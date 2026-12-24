import { FileHelper } from '@start9labs/start-sdk'
import type { manifest as nodeManifest } from 'rbitcoin-startos/startos/manifest'
import * as fs from 'node:fs/promises'
import { sdk } from './sdk'
import { i18n } from './i18n'
import {
  nodePackageId,
  nodePorts,
  nodeRpcVolumeId,
  cookieMountpoint,
  cookiePath,
  uiPort,
} from './utils'
import {
  checkNode,
  checkStorage,
  checkAddressIndex,
  checkEsplora,
} from './health'

type Testnet5NodeManifest = Omit<typeof nodeManifest, 'id'> & {
  id: typeof nodePackageId
}

export const main = sdk.setupMain(async ({ effects }) => {
  const rpc = await sdk.host
    .getBridgeAddress(effects, {
      packageId: nodePackageId,
      hostId: 'rpc',
      internalPort: nodePorts.rpc,
      ssl: false,
    })
    .const()
  const electrum = await sdk.host
    .getBridgeAddress(effects, {
      packageId: nodePackageId,
      hostId: 'electrum',
      internalPort: nodePorts.electrum,
      ssl: false,
    })
    .const()
  const esplora = await sdk.host
    .getBridgeAddress(effects, {
      packageId: nodePackageId,
      hostId: 'esplora',
      internalPort: nodePorts.esplora,
      ssl: false,
    })
    .const()
  if (!rpc || !electrum || !esplora) {
    return sdk.Daemons.of(effects).addHealthCheck('node-connection', {
      ready: {
        display: i18n('Testnet5 node connection'),
        fn: async () => ({
          result: 'failure',
          message: i18n(
            'Enable RPC, Electrum, and Esplora in rbitcoin Testnet5',
          ),
        }),
      },
      requires: [],
    })
  }
  const data = sdk.volumes['testnet5-data'].path
  await fs.mkdir(data, { recursive: true })
  await fs.chown(data, 65532, 65532)
  await fs.chmod(data, 0o700)
  const rpcUrl = new URL(`http://${rpc}`)
  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'explorer' },
    sdk.Mounts.of()
      .mountVolume({
        volume: sdk.volumes['testnet5-data'],
        subpath: null,
        mountpoint: '/data',
        readonly: false,
      })
      .mountDependency<Testnet5NodeManifest>({
        dependencyId: nodePackageId,
        volumeId: nodeRpcVolumeId,
        subpath: null,
        mountpoint: cookieMountpoint,
        readonly: true,
      }),
    'explorer',
  )
  const cookie = (
    await FileHelper.string(`${await sub.rootfs}${cookiePath}`)
      .read()
      .const(effects)
  )?.trimEnd()
  const split = cookie?.indexOf(':') ?? -1
  if (
    !cookie ||
    split < 1 ||
    split === cookie.length - 1 ||
    /[\r\n]/.test(cookie)
  ) {
    return sdk.Daemons.of(effects).addHealthCheck('node-connection', {
      ready: {
        display: i18n('Testnet5 node connection'),
        fn: async () => ({
          result: 'failure',
          message: i18n('Generate RPC credentials in rbitcoin Testnet5'),
        }),
      },
      requires: [],
    })
  }
  const ip = await sdk.getContainerIp(effects).const()
  const explorerUrl = `http://${ip.includes(':') ? `[${ip}]` : ip}:${uiPort}`
  const proxyIp = await sdk.getOsIp(effects)
  return sdk.Daemons.of(effects)
    .addDaemon('explorer', {
      subcontainer: sub,
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          LISTEN_ADDR: `[::]:${uiPort}`,
          WEB_DIR: '/srv/web',
          DATA_DIR: '/data',
          TESTNET5_RPC_HOST: rpcUrl.hostname.replace(/^\[|\]$/g, ''),
          TESTNET5_RPC_PORT: rpcUrl.port || '80',
          TESTNET5_RPC_USER: cookie.slice(0, split),
          TESTNET5_RPC_PASSWORD: cookie.slice(split + 1),
          TESTNET5_ELECTRUM_ADDR: electrum,
          TESTNET5_ESPLORA_URL: `http://${esplora}`,
          BROADCAST_ENABLED: 'false',
          MCP_ENABLED: 'false',
          LOG_REQUESTS: 'failures',
          LOG_CLIENT_ADDR: 'false',
          CLOUDFLARE_WEB_ANALYTICS: 'false',
          TRUSTED_PROXY_HEADER: 'X-Forwarded-For',
          TRUSTED_PROXIES: proxyIp,
        },
      },
      ready: {
        display: i18n('Web interface'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('The explorer is available'),
            errorMessage: i18n(
              'The explorer is unavailable. Check the explorer logs',
            ),
          }),
      },
      requires: [],
    })
    .addHealthCheck('node-connection', {
      ready: {
        display: i18n('Testnet5 node connection'),
        fn: () => checkNode(explorerUrl, rpcUrl, cookie),
        trigger: sdk.trigger.statusTrigger(30_000, {
          starting: 5_000,
          failure: 5_000,
        }),
      },
      requires: ['explorer'],
    })
    .addHealthCheck('esplora', {
      ready: {
        display: i18n('Esplora API'),
        fn: () => checkEsplora(`http://${esplora}`),
        trigger: sdk.trigger.statusTrigger(30_000, {
          starting: 5_000,
          failure: 5_000,
        }),
      },
      requires: ['explorer'],
    })
    .addHealthCheck('storage', {
      ready: {
        display: i18n('Explorer storage'),
        fn: () => checkStorage(explorerUrl),
        trigger: sdk.trigger.statusTrigger(30_000, {
          starting: 5_000,
          failure: 5_000,
        }),
      },
      requires: ['explorer'],
    })
    .addHealthCheck('address-index', {
      ready: {
        display: i18n('Address history index'),
        fn: () => checkAddressIndex(explorerUrl),
        trigger: sdk.trigger.statusTrigger(30_000, {
          starting: 5_000,
          failure: 5_000,
        }),
      },
      requires: ['explorer'],
    })
})
