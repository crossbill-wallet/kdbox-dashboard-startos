# AGENTS.md

This is a StartOS service-package repository: it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Clone with `--recursive`, or run `git submodule update --init` first.** The image builds from `upstream-project`, and an empty checkout fails at the Docker step.
- **Keep the daemon and the actions running as `root`.** The Set Password action writes `auth.json` to the data volume as root, and the daemon reads it.
- **No dependencies.** The dashboard reaches the miners on the local network straight from its own container, over SSH. It needs no other service on the server.
- **The dashboard's `/api/summary` answers 127.0.0.1 without a session.** The health checks in `startos/main.ts` read it; keep that contract when changing either side.
- **The release workflows are left out:** this package is published by hand with `start-cli` to the Crossbill registry. `build.yml` still builds every pull request.
- **Git:** never commit to `master`; work on a branch, open a pull request, and merge it with a merge commit, not a squash. Commits are authored as Finchly6819 with the GitHub noreply address. Nothing personal goes in the repository or the registry.
