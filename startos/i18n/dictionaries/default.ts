export const DEFAULT_LANG = 'en_US'

const dict = {
  // interfaces.ts
  'Web UI': 0,
  'The Crossbill Mining Dashboard in the browser, behind the password from the Set Password action.': 1,

  // actions/setPassword.ts
  'Set Password': 2,
  'Make a new random password for signing in to the Crossbill Mining Dashboard. Every open session is signed out.': 3,
  'This replaces the current password, and every open session is signed out.': 4,
  'Crossbill Mining Dashboard Password': 5,
  'Sign in to the Crossbill Mining Dashboard with this password. It is shown only now: keep it in your password manager.': 6,

  // init/watchPassword.ts
  'Set the password for signing in to the Crossbill Mining Dashboard': 7,

  // main.ts
  'Web Interface': 8,
  'The web interface is ready': 9,
  'The web interface is not ready': 10,
  Miners: 11,
  Hashrate: 12,
  'Hottest Chip': 13,
  'No miners added yet': 14,
  'Checking the miners': 15,
  'The dashboard did not answer': 16,
  'No miner is mining': 17,
  'No temperature read yet': 18,

  // actions/convertKdBox.ts
  'Convert a KD Box': 19,
  'Set up a new original Goldshell KD Box to mine BLAKE2b, and add it to the dashboard. This signs in to the miner over SSH (starting SSH through the miner’s own page first when it is switched off, as on firmware 2.2.1), copies the kd-video800.sh script by Mining Degen to it, runs its installer with your pool settings, and starts mining. A box that is already converted is left as it is when the pool details match; enter different pool details to change its pool. Run this on it again too if it dropped off the dashboard after a power cut.': 20,
  'For the original KD Box only, on firmware 2.2.1 or older: not the KD Box Pro or KD Box II, and do not update the miner’s firmware, because 2.2.3 and later lock SSH. A box already on those can be put back on 2.2.1 first: see Instructions. The script replaces the miner’s stock fan and heat control with its own safety stop at 84 C, and is not supported by Goldshell. This also writes a small boot file on the miner that keeps its SSH server on. Give the box clear airflow and a fixed IP address first, and watch its temperature for the first hour. It downloads the script from Mining Degen’s gist, so it needs internet access the first time.': 21,
  'Miner IP Address': 22,
  'The KD Box’s address on your network, from your router’s list of devices. Reserve it there so it does not change.': 23,
  'An IP address, such as 192.168.1.87': 24,
  Name: 25,
  'What to call this miner on the dashboard.': 26,
  'Root SSH Password': 27,
  'Leave empty to try the two factory passwords reported for this firmware: 192837465, then !@#$%123. Enter it if the box has its own.': 28,
  'Pool Address': 29,
  'Where the miner sends its work: your BLAKE2b pool’s host name, or the LAN IP address of the server running your Datum gateway. No stratum+tcp:// and no port.': 30,
  'A host name or IP address: letters, digits, dots and dashes': 31,
  'Pool Port': 32,
  'The pool’s stratum port. The Datum Gateway (BLAKE2b) Companion listens on 23336.': 33,
  Worker: 34,
  'What the pool credits. For most BLAKE2b pools and a Datum gateway: your payout address, a dot, and a label for this box, with no spaces.': 35,
  'Letters, digits and . _ : @ + - only, with no spaces': 36,
  'Pool Password': 37,
  'Most pools ignore it. Leave empty for x.': 38,
  'The miner took too long to answer. Open the Web UI to see whether it was added, then run this again if not.': 39,
  'The conversion did not run': 40,
  'KD Box Ready': 41,
  'Miner Page Password': 42,
  'Only used when SSH is switched off on the miner: the password that unlocks the miner’s own web page. Leave empty for the factory one, 123456789.': 43,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
