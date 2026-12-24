import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'rbitcoin-space-testnet5',
  title: 'rbitcoin.space Testnet5',
  license: 'MIT AND CC-BY-4.0',
  packageRepo: 'https://github.com/remcoros/rbitcoin-space-startos',
  upstreamRepo: 'https://github.com/smolcars/rbitcoin-space',
  donationUrl: null,
  marketingUrl: 'https://rbitcoin.space',
  description: { short, long },
  volumes: ['testnet5-data'],
  images: {
    explorer: {
      source: {
        dockerTag:
          'ghcr.io/smolcars/rbitcoin-space:0.7.0@sha256:1dc01132674cabf6406848eb2fa3ca0e57dcaff2e807746fdab66dfe3fd50bb7',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
