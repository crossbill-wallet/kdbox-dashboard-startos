import { sdk } from './sdk'

// None: the dashboard reaches the miners on the local network directly from
// its own container, over SSH. It needs no other service on this server.
export const dependencies = sdk.Dependencies.of()
