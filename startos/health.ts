import { z } from '@start9labs/start-sdk'
import { i18n } from './i18n'
import { testnet5Genesis } from './utils'

const readiness = z.looseObject({
  networks: z.looseObject({
    testnet5: z.looseObject({
      rpc: z.enum([
        'pending',
        'ok',
        'auth_failed',
        'wrong_network',
        'unreachable',
      ]),
      electrum: z.boolean(),
      store: z.enum([
        'off',
        'open_failed',
        'failing',
        'wrong_chain',
        'waiting',
        'ok',
      ]),
      address_index: z.enum(['unknown', 'on', 'off']),
    }),
  }),
})

async function readReadiness(url: string) {
  const response = await fetch(`${url}/readyz`, {
    signal: AbortSignal.timeout(5000),
  })
  if (response.status !== 200 && response.status !== 503) {
    throw new Error('Unexpected readiness status')
  }
  return readiness.parse(await response.json()).networks.testnet5
}

const genesisReply = z.object({ result: z.hash('sha256') })

async function readGenesis(url: URL, cookie: string) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(cookie).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 'testnet5-genesis',
      method: 'getblockhash',
      params: [0],
    }),
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error('Genesis lookup failed')
  return genesisReply.parse(await response.json()).result
}

export async function checkNode(url: string, rpc: URL, cookie: string) {
  try {
    const state = await readReadiness(url)
    if (state.rpc === 'pending')
      return {
        result: 'starting' as const,
        waiting: true,
        message: i18n('Waiting for the first Testnet5 RPC check'),
      }
    if (state.rpc === 'auth_failed')
      return {
        result: 'failure' as const,
        message: i18n(
          'rbitcoin Testnet5 rejected the connection. Check its RPC credentials',
        ),
      }
    if (state.rpc === 'wrong_network')
      return {
        result: 'failure' as const,
        message: i18n(
          'The node is serving a different network. Check rbitcoin Testnet5',
        ),
      }
    if (state.rpc !== 'ok')
      return {
        result: 'failure' as const,
        message: i18n(
          'Testnet5 RPC is unreachable. Check Client APIs in rbitcoin Testnet5',
        ),
      }
    const genesis = await readGenesis(rpc, cookie).catch(() => null)
    if (!genesis)
      return {
        result: 'failure' as const,
        message: i18n(
          'Testnet5 block zero is unavailable. Check node synchronization and RPC',
        ),
      }
    if (genesis !== testnet5Genesis)
      return {
        result: 'failure' as const,
        message: i18n(
          'The node returned a different genesis block. Check rbitcoin Testnet5',
        ),
      }
    return state.electrum
      ? {
          result: 'success' as const,
          message: i18n('Testnet5 RPC and Electrum are ready'),
        }
      : {
          result: 'failure' as const,
          message: i18n(
            'Testnet5 Electrum is disconnected. Check Client APIs in rbitcoin Testnet5',
          ),
        }
  } catch {
    return {
      result: 'failure' as const,
      message: i18n('Explorer status is unavailable. Check the explorer logs'),
    }
  }
}

export async function checkStorage(url: string) {
  try {
    const state = await readReadiness(url)
    switch (state.store) {
      case 'ok':
        return {
          result: 'success' as const,
          message: i18n('Explorer storage is ready'),
        }
      case 'waiting':
        return {
          result: 'starting' as const,
          waiting: true,
          message: i18n(
            'Waiting for the node chain verification before storing history',
          ),
        }
      case 'open_failed':
        return {
          result: 'failure' as const,
          message: i18n(
            'The explorer database could not open. Check the logs and available disk space',
          ),
        }
      case 'failing':
        return {
          result: 'failure' as const,
          message: i18n(
            'The explorer database cannot write. Check available disk space and the logs',
          ),
        }
      case 'wrong_chain':
        return {
          result: 'failure' as const,
          message: i18n(
            'The explorer database belongs to a different network. Restore a Testnet5 backup',
          ),
        }
      case 'off':
        return {
          result: 'failure' as const,
          message: i18n(
            'Explorer storage is disabled. Check the explorer logs',
          ),
        }
    }
  } catch {
    return {
      result: 'failure' as const,
      message: i18n('Explorer status is unavailable. Check the explorer logs'),
    }
  }
}

export async function checkAddressIndex(url: string) {
  try {
    const state = await readReadiness(url)
    switch (state.address_index) {
      case 'on':
        return {
          result: 'success' as const,
          message: i18n('The address history index is enabled'),
        }
      case 'off':
        return {
          result: 'failure' as const,
          message: i18n(
            'Enable the address history index in rbitcoin Testnet5 to use address pages',
          ),
        }
      case 'unknown':
        return {
          result: 'starting' as const,
          waiting: true,
          message: i18n('Waiting for the Testnet5 address history check'),
        }
    }
  } catch {
    return {
      result: 'failure' as const,
      message: i18n('Explorer status is unavailable. Check the explorer logs'),
    }
  }
}

export async function checkEsplora(url: string) {
  try {
    const response = await fetch(`${url}/blocks/tip/height`, {
      signal: AbortSignal.timeout(5000),
    })
    const height = (await response.text()).trim()
    if (
      !response.ok ||
      !/^\d+$/.test(height) ||
      !Number.isSafeInteger(Number(height))
    ) {
      return {
        result: 'failure' as const,
        message: i18n(
          'Esplora returned an invalid block height. Check Client APIs in rbitcoin Testnet5',
        ),
      }
    }
    return {
      result: 'success' as const,
      message: i18n('Esplora is serving block data'),
    }
  } catch {
    return {
      result: 'failure' as const,
      message: i18n(
        'Testnet5 Esplora is unreachable. Check Client APIs in rbitcoin Testnet5',
      ),
    }
  }
}
