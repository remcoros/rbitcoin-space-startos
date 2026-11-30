export const DEFAULT_LANG = 'en_US'

const dict = {
  'Provides Testnet5 blocks, transactions, addresses, and the live mempool.': 0,
  'Testnet5 node connection': 1,
  'Enable RPC, Electrum, and Esplora in rbitcoin Testnet5': 2,
  'Generate RPC credentials in rbitcoin Testnet5': 3,
  'Web interface': 4,
  'The explorer is available': 5,
  'The explorer is unavailable. Check the explorer logs': 6,
  'Testnet5 RPC and Electrum are ready': 7,
  'Testnet5 block zero is unavailable. Check node synchronization and RPC': 8,
  'The node returned a different genesis block. Check rbitcoin Testnet5': 9,
  'Testnet5 Explorer': 10,
  'Browse Testnet5 blocks, transactions, and the live mempool without signing in.': 11,
  'Enable RPC, Electrum, and Esplora for the explorer': 19,
  'Enable the address history index for explorer address pages': 20,
  'Waiting for the first Testnet5 RPC check': 21,
  'rbitcoin Testnet5 rejected the connection. Check its RPC credentials': 22,
  'The node is serving a different network. Check rbitcoin Testnet5': 23,
  'Testnet5 RPC is unreachable. Check Client APIs in rbitcoin Testnet5': 24,
  'Testnet5 Electrum is disconnected. Check Client APIs in rbitcoin Testnet5': 25,
  'Explorer status is unavailable. Check the explorer logs': 26,
  'Explorer storage is ready': 27,
  'Waiting for the node chain verification before storing history': 28,
  'The explorer database could not open. Check the logs and available disk space': 29,
  'The explorer database cannot write. Check available disk space and the logs': 30,
  'The explorer database belongs to a different network. Restore a Testnet5 backup': 31,
  'Explorer storage is disabled. Check the explorer logs': 32,
  'The address history index is enabled': 33,
  'Enable the address history index in rbitcoin Testnet5 to use address pages': 34,
  'Waiting for the Testnet5 address history check': 35,
  'Esplora returned an invalid block height. Check Client APIs in rbitcoin Testnet5': 36,
  'Esplora is serving block data': 37,
  'Testnet5 Esplora is unreachable. Check Client APIs in rbitcoin Testnet5': 38,
  'Esplora API': 39,
  'Explorer storage': 40,
  'Address history index': 41,
} as const

export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
