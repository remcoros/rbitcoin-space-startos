import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'rbitcoin-space',
  title: 'rbitcoin.space',
  license: 'MIT',
  packageRepo: 'https://github.com/remcoros/rbitcoin-space-startos',
  upstreamRepo: 'https://github.com/smolcars/rbitcoin-space',
  donationUrl: null,
  marketingUrl: 'https://rbitcoin.space',
  description: { short, long },
  volumes: ['data', 'startos'],
  images: {
    explorer: {
      source: {
        dockerTag:
          'ghcr.io/smolcars/rbitcoin-space:0.6.0@sha256:4798b3bb176a08294b53559254b522811b805892d583b028ea28b9b4527cd239',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
