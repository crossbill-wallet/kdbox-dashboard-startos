import { i18n } from './i18n'
import { sdk } from './sdk'
import { appCommand, dataDir, dataMounts, uiPort } from './utils'
import { uiHostId, uiInterfaceId } from './interfaces'

// What the dashboard's /api/summary answers this container (no session needed
// from 127.0.0.1): totals across the miners it watches.
type Summary = {
  miners: number
  mining: number
  pending: number
  hashrate_ghs: number
  fault: string[]
  offline: string[]
  idle: string[]
  stopped: string[]
  hottest_c: number | null
  hottest_miner: string
}

const readSummary = async (): Promise<Summary | null> => {
  try {
    const res = await fetch(`http://127.0.0.1:${uiPort}/api/summary`)
    return res.ok ? ((await res.json()) as Summary) : null
  } catch {
    return null
  }
}

const hashrate = (ghs: number) =>
  ghs >= 1000 ? `${(ghs / 1000).toFixed(2)} TH/s` : `${Math.round(ghs)} GH/s`

// The conversion script stops a box at 84 C; this warns a little before.
const hotChip = 78

export const main = sdk.setupMain(async ({ effects }) => {
  // The Web UI's onion addresses, for the codes that pair Crossbill: an iPhone
  // reaches the dashboard through Tor. The .const() restarts the dashboard when
  // they change.
  const onions = await sdk.host
    .getOwn(effects, uiHostId, (host) =>
      (
        host?.bindings[uiPort]?.interfaces[uiInterfaceId]?.addressInfo
          .filter({ predicate: (h) => h.hostname.endsWith('.onion') })
          .format('urlstring') ?? []
      ).sort(),
    )
    .const()

  return sdk.Daemons.of(effects)
    .addDaemon('primary', {
      subcontainer: sdk.SubContainer.of(
        effects,
        { imageId: 'kdbox-dashboard' },
        dataMounts,
        'kdbox-dashboard',
      ),
      // Root, as the data volume and the Set Password action write as root.
      exec: {
        command: [...appCommand, '--no-browser'],
        user: 'root',
        env: {
          KDBOX_HOST: '0.0.0.0',
          KDBOX_PORT: String(uiPort),
          KDBOX_DATA_DIR: dataDir,
          KDBOX_ADDRESSES: onions.join(','),
        },
      },
      ready: {
        display: i18n('Web Interface'),
        fn: () =>
          sdk.healthCheck.checkWebUrl(
            effects,
            `http://127.0.0.1:${uiPort}/api/health`,
            {
              successMessage: i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is not ready'),
            },
          ),
      },
      requires: [],
    })
    .addHealthCheck('miners', {
      ready: {
        display: i18n('Miners'),
        fn: async () => {
          const s = await readSummary()
          if (!s)
            return {
              result: 'failure',
              message: i18n('The dashboard did not answer'),
            }
          if (s.miners === 0)
            return { result: 'disabled', message: i18n('No miners added yet') }
          const trouble = [...s.fault, ...s.offline, ...s.idle]
          if (s.pending > 0 && s.mining === 0 && trouble.length === 0)
            return { result: 'starting', message: i18n('Checking the miners') }
          const count = `${s.mining} of ${s.miners} mining`
          const stopped = s.stopped.length
            ? `, ${s.stopped.length} stopped`
            : ''
          if (trouble.length)
            return {
              result: 'failure',
              message: `${count}${stopped}. Needs a look: ${trouble.join(', ')}`,
            }
          return { result: 'success', message: `${count}${stopped}` }
        },
      },
      requires: ['primary'],
    })
    .addHealthCheck('hashrate', {
      ready: {
        display: i18n('Hashrate'),
        fn: async () => {
          const s = await readSummary()
          if (!s)
            return {
              result: 'failure',
              message: i18n('The dashboard did not answer'),
            }
          if (s.miners === 0)
            return { result: 'disabled', message: i18n('No miners added yet') }
          if (s.mining === 0)
            return s.pending > 0
              ? { result: 'starting', message: i18n('Checking the miners') }
              : { result: 'failure', message: i18n('No miner is mining') }
          return { result: 'success', message: hashrate(s.hashrate_ghs) }
        },
      },
      requires: ['primary'],
    })
    .addHealthCheck('temperature', {
      ready: {
        display: i18n('Hottest Chip'),
        fn: async () => {
          const s = await readSummary()
          if (!s)
            return {
              result: 'failure',
              message: i18n('The dashboard did not answer'),
            }
          if (s.miners === 0)
            return { result: 'disabled', message: i18n('No miners added yet') }
          if (s.hottest_c === null)
            return {
              result: 'starting',
              message: i18n('No temperature read yet'),
            }
          const message = `${Math.round(s.hottest_c)} C on ${s.hottest_miner}`
          return s.hottest_c >= hotChip
            ? {
                result: 'failure',
                message: `${message}. The conversion script stops a box at 84 C.`,
              }
            : { result: 'success', message }
        },
      },
      requires: ['primary'],
    })
})
