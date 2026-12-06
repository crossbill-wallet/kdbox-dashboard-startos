import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 8080
export const dataDir = '/data'
export const appCommand: [string, ...string[]] = [
  'python3',
  '/app/kdbox_dashboard.py',
]

export const dataMounts = sdk.Mounts.of().mountVolume({
  volumeId: 'main',
  subpath: null,
  mountpoint: dataDir,
  readonly: false,
})

/**
 * Runs the dashboard's own command line (`python3 /app/kdbox_dashboard.py …`)
 * against the data volume, in a throwaway container. As root, like the daemon.
 */
export const runAppCommand = (
  effects: T.Effects,
  name: string,
  args: string[],
) =>
  sdk.SubContainer.withTemp(
    effects,
    { imageId: 'kdbox-dashboard' },
    dataMounts,
    name,
    (sub) =>
      sub.execFail([...appCommand, ...args], {
        user: 'root',
        env: { KDBOX_DATA_DIR: dataDir },
      }),
  )
