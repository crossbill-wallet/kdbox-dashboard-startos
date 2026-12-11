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
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
