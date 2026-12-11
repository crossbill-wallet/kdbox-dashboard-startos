import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'kdbox-dashboard',
  title: 'Crossbill Mining Dashboard',
  license: 'Apache-2.0',
  packageRepo: 'https://github.com/crossbill-wallet/kdbox-dashboard-startos',
  upstreamRepo: 'https://github.com/crossbill-wallet/kdbox-dashboard',
  marketingUrl: 'https://github.com/crossbill-wallet/kdbox-dashboard',
  donationUrl: null,
  description: { short, long },
  volumes: ['main'],
  images: {
    'kdbox-dashboard': {
      source: {
        dockerBuild: {
          workdir: './upstream-project',
          dockerfile: './upstream-project/server/Dockerfile',
        },
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
