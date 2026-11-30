import { sdk } from './sdk'
import { i18n } from './i18n'
import { uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const origin = await sdk.MultiHost.of(effects, 'testnet5-ui').bindPort(
    uiPort,
    {
      protocol: 'http',
      preferredExternalPort: uiPort,
      addSsl: { alpn: ['http/1.1'], preferredExternalPort: 8446 },
      proxy: { addXForwardedHeaders: true },
    },
  )
  return [
    await origin.export([
      sdk.createInterface(effects, {
        id: 'testnet5-ui',
        name: i18n('Testnet5 Explorer'),
        description: i18n(
          'Browse Testnet5 blocks, transactions, and the live mempool without signing in.',
        ),
        type: 'ui',
        masked: false,
        schemeOverride: null,
        username: null,
        path: '/testnet5/',
        query: {},
      }),
    ]),
  ]
})
