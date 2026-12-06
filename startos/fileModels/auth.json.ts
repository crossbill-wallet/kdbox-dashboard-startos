import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// Written only by the dashboard (`set-password`): the sign-in password's
// PBKDF2 hash and the secret that signs sessions. Read here to know whether a
// password has been set.
const shape = z.looseObject({
  hash: z.string().optional().catch(undefined),
})

export const authJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: '/auth.json' },
  shape,
)
