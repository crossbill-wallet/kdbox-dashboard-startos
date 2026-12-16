import { sdk } from '../sdk'
import { convertKdBox } from './convertKdBox'
import { setPassword } from './setPassword'

export const actions = sdk.Actions.of()
  .addAction(setPassword)
  .addAction(convertKdBox)
