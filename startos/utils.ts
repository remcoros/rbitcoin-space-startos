import { rpcCookieName } from 'rbitcoin-startos/startos/utils'

export { rpcVolumeId as nodeRpcVolumeId } from 'rbitcoin-startos/startos/utils'

export const uiPort = 8085
export const nodePackageId = 'rbitcoin-testnet5'
export const nodePorts = { rpc: 18352, electrum: 50005, esplora: 3005 }
export const cookieMountpoint = '/mnt/rbitcoin-testnet5'
export const cookiePath = `${cookieMountpoint}/${rpcCookieName}`

export const testnet5Genesis =
  '00000000000008c1637e7d3252dc1c333d4546fd6fff6a474b200d674a91d497'
