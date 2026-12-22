import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { appCommand, dataDir, dataMounts } from '../utils'

// What `kdbox_dashboard.py convert --json` prints.
type Converted = { ok: boolean; message: string; steps: string[] }

// Signing in, the download, the copy and the script's installer take about a
// minute. Waiting for a miner's page to come up, to start its SSH, can add
// two more. Past this the container is stopped.
const convertTimeoutMs = 300_000

export const convertKdBox = sdk.Action.withInput(
  'convert-kdbox',

  async () => ({
    name: i18n('Convert a KD Box'),
    description: i18n(
      'Set up a new original Goldshell KD Box to mine BLAKE2b, and add it to the dashboard. This signs in to the miner over SSH (starting SSH through the miner’s own page first when it is switched off, as on firmware 2.2.1), copies the kd-video800.sh script by Mining Degen to it, runs its installer with your pool settings, and starts mining. A box that is already converted is left as it is when the pool details match; enter different pool details to change its pool. Run this on it again too if it dropped off the dashboard after a power cut.',
    ),
    warning: i18n(
      'For the original KD Box only, on firmware 2.2.1 or older: not the KD Box Pro or KD Box II, and do not update the miner’s firmware, because 2.2.3 and later lock SSH. A box already on those can be put back on 2.2.1 first: see Instructions. The script replaces the miner’s stock fan and heat control with its own safety stop at 84 C, and is not supported by Goldshell. This also writes a small boot file on the miner that keeps its SSH server on. Give the box clear airflow and a fixed IP address first, and watch its temperature for the first hour. It downloads the script from Mining Degen’s gist, so it needs internet access the first time.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  sdk.InputSpec.of({
    host: sdk.Value.text({
      name: i18n('Miner IP Address'),
      description: i18n(
        'The KD Box’s address on your network, from your router’s list of devices. Reserve it there so it does not change.',
      ),
      required: true,
      default: null,
      placeholder: '192.168.1.87',
      patterns: [
        {
          regex: '^[A-Za-z0-9][A-Za-z0-9.-]*$',
          description: i18n('An IP address, such as 192.168.1.87'),
        },
      ],
    }),
    name: sdk.Value.text({
      name: i18n('Name'),
      description: i18n('What to call this miner on the dashboard.'),
      required: false,
      default: null,
      placeholder: 'KD Box 1',
      maxLength: 40,
    }),
    password: sdk.Value.text({
      name: i18n('Root SSH Password'),
      description: i18n(
        'Leave empty to try the two factory passwords reported for this firmware: 192837465, then !@#$%123. Enter it if the box has its own.',
      ),
      required: false,
      masked: true,
      default: null,
    }),
    webPassword: sdk.Value.text({
      name: i18n('Miner Page Password'),
      description: i18n(
        'Only used when SSH is switched off on the miner: the password that unlocks the miner’s own web page. Leave empty for the factory one, 123456789.',
      ),
      required: false,
      masked: true,
      default: null,
    }),
    poolHost: sdk.Value.text({
      name: i18n('Pool Address'),
      description: i18n(
        'Where the miner sends its work: your BLAKE2b pool’s host name, or the LAN IP address of the server running your Datum gateway. No stratum+tcp:// and no port.',
      ),
      required: true,
      default: null,
      placeholder: '192.168.1.20',
      patterns: [
        {
          regex: '^[A-Za-z0-9.-]+$',
          description: i18n(
            'A host name or IP address: letters, digits, dots and dashes',
          ),
        },
      ],
    }),
    poolPort: sdk.Value.number({
      name: i18n('Pool Port'),
      description: i18n(
        'The pool’s stratum port. The Datum Gateway (BLAKE2b) Companion listens on 23336.',
      ),
      required: true,
      default: null,
      placeholder: '23336',
      integer: true,
      min: 1,
      max: 65535,
    }),
    worker: sdk.Value.text({
      name: i18n('Worker'),
      description: i18n(
        'What the pool credits. For most BLAKE2b pools and a Datum gateway: your payout address, a dot, and a label for this box, with no spaces.',
      ),
      required: true,
      default: null,
      placeholder: 'bc1q...xyz.KDbox1',
      patterns: [
        {
          regex: '^[A-Za-z0-9._:@+-]+$',
          description: i18n(
            'Letters, digits and . _ : @ + - only, with no spaces',
          ),
        },
      ],
    }),
    poolPassword: sdk.Value.text({
      name: i18n('Pool Password'),
      description: i18n('Most pools ignore it. Leave empty for x.'),
      required: false,
      default: null,
      placeholder: 'x',
      patterns: [
        {
          regex: '^[A-Za-z0-9._:@+-]*$',
          description: i18n(
            'Letters, digits and . _ : @ + - only, with no spaces',
          ),
        },
      ],
    }),
  }),

  async () => ({}),

  async ({ effects, input }) => {
    // The details go in on stdin, never on the command line.
    const request = JSON.stringify({
      host: input.host,
      name: input.name ?? '',
      password: input.password ?? '',
      web_password: input.webPassword ?? '',
      pool_host: input.poolHost,
      pool_port: input.poolPort,
      worker: input.worker,
      pool_pass: input.poolPassword ?? '',
    })
    const res = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'kdbox-dashboard' },
      dataMounts,
      'convert-kdbox',
      (sub) =>
        sub.exec([...appCommand, 'convert', '--json'], {
          user: 'root',
          env: { KDBOX_DATA_DIR: dataDir },
          input: request,
          timeout: convertTimeoutMs,
        }),
    )
    if (res.timedOutAfter !== null) {
      throw new Error(
        i18n(
          'The miner took too long to answer. Open the Web UI to see whether it was added, then run this again if not.',
        ),
      )
    }
    let out: Converted
    try {
      out = JSON.parse(String(res.stdout).trim()) as Converted
    } catch {
      throw new Error(
        String(res.stderr).trim().split('\n').pop() ||
          i18n('The conversion did not run'),
      )
    }
    if (!out.ok) throw new Error(out.message)

    return {
      version: '1',
      title: i18n('KD Box Ready'),
      message: [out.message, '', ...out.steps.map((s) => `- ${s}`)].join('\n'),
      result: null,
    }
  },
)
