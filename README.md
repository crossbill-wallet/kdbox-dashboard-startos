<p align="center">
  <img src="icon.png" alt="Crossbill Mining Dashboard Logo" width="21%">
</p>

# Crossbill Mining Dashboard on StartOS

> Everything not listed in this document should behave the same as upstream Crossbill Mining Dashboard
> (`README.md` in the upstream repository). If a feature, setting, or behavior is not mentioned
> here, the upstream documentation is accurate and fully applicable. See the Documentation section
> of `instructions.md` for links.

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

## Image and Container Runtime

The image is built from the upstream repository, checked out as the `upstream-project` submodule, with upstream's own `server/Dockerfile`: Python 3.12 on Debian slim with the OpenSSH client, holding `kdbox_dashboard.py` and the icon, with no pip packages.

| Item          | Value                                                                              |
| ------------- | ---------------------------------------------------------------------------------- |
| Image         | `kdbox-dashboard`, built from `upstream-project/server/Dockerfile`                 |
| Architectures | x86_64, aarch64                                                                    |
| Entrypoint    | `python3 /app/kdbox_dashboard.py --no-browser`, run as `root`                      |
| Subcontainers | `kdbox-dashboard`: the one daemon, `primary`, which serves the page and API on 8080 |

The daemon runs as root because the Set Password action writes `auth.json` as root, from a throwaway container of the same image (`python3 /app/kdbox_dashboard.py set-password …`), against the same volume.

To look inside a running install: `start-cli package attach kdbox-dashboard -n kdbox-dashboard -- sh`.

## Volume and Data Layout

One volume, `main`, mounted at `/data`, holds everything the dashboard keeps.

| Path in `/data` | What it is                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------ |
| `miners.json`   | Each miner: name, IP address, SSH port, user and password                                  |
| `auth.json`     | The sign-in password's PBKDF2-SHA256 hash and the secret that signs session cookies        |
| `host-keys/`    | Each miner's SSH host key, one file per miner, saved on first connection                   |

No database: each file is plain JSON, written atomically. The askpass helper that hands a miner's password to `ssh` lives in a private temporary folder, not on the volume.

## File Models

The package models one of the dashboard's files and writes none. Everything is passed to the dashboard as environment variables on each start.

- **`auth.json`** is written only by the dashboard (`set-password`, which the Set Password action runs). The package reads it to know whether a password is set (a `hash` field). The dashboard reads it again whenever it changes, so a new password takes effect, and signs out every session, with no restart. A hand edit that breaks it locks every session out until Set Password runs again.

Environment variables the package sets on every start:

| Variable         | Value     |
| ---------------- | --------- |
| `KDBOX_HOST`     | `0.0.0.0` |
| `KDBOX_PORT`     | `8080`    |
| `KDBOX_DATA_DIR` | `/data`   |

## Dependencies

None. The dashboard reaches each miner on the local network straight from its container, over SSH on port 22 (or the port given for that miner). It needs no other service on this server.

## Network Access and Interfaces

One interface serves the page and its API.

| Interface | Host id | Port | Protocol | Type |
| --------- | ------- | ---- | -------- | ---- |
| Web UI    | `ui`    | 8080 | HTTP     | `ui` |

The dashboard's own sign-in page guards everything but `/login`, `/api/health`, `/icon.png` and `/api/summary`, which answers requests from 127.0.0.1 only. Until a password is set it shows only a page asking for one. Calls that change anything also need a request header a page on another site cannot send. Outbound, it opens SSH to the miners' addresses on the local network and nothing else.

## Installation and First-Run Flow

One critical task must be done before the first start: Set Password. Then the user starts the service, opens the Web UI, signs in, and adds each miner by IP address and root SSH password.

## Actions

- **Set Password** (`set-password`). Run on install (a critical task asks for it) and whenever the password is lost or should change. Runs `python3 /app/kdbox_dashboard.py set-password` with a new random 24-character password, which replaces `auth.json` with a new hash and a new session secret, signing out every session. Takes a second or two, works with the service running or stopped, and is safe to repeat; each run makes a new password. Returns the password once, masked and copyable. It is not stored anywhere in clear.
- **Convert a KD Box** (`convert-kdbox`). Takes a miner's IP address, a name, its root SSH password (empty tries the two factory passwords), the miner page password (empty means the factory one; used only when SSH is off), and the pool host, port, worker and password. Runs `python3 /app/kdbox_dashboard.py convert --json` in a throwaway container of the same image against the same volume, with the details on stdin. The dashboard signs in to the miner, checks it is an original KD Box, downloads `kd-video800.sh` from Mining Degen's gist at a fixed revision (SHA-256 checked, cached in the volume as `kd-video800.sh`), copies it to the miner, runs its installer, and appends the miner to `miners.json`, which the running daemon re-reads within ten seconds. Works with the service running or stopped. Takes up to a minute, or three when SSH has to be started; stopped after five. Needs outbound internet access the first time, and SSH to the miner. When SSH does not answer, the dashboard waits up to 75 seconds for the miner's web page, signs in to it and sends `PUT /mcb/protect`, which starts SSH on stock firmware 2.2.1. After signing in it writes `/etc/init.d/S98crossbillssh` on the miner, a boot file that keeps `sshd` running. A miner already converted keeps its script, whether or not it is on the dashboard. If the pool details given match the ones in its `/mnt/config/kd-video800.json`, only the SSH check and the boot file apply. If they differ, the dashboard runs the script's own `stop`, `install` (with the new details on stdin) and `resume`, which rewrites that file and restarts mining. After every start it polls `intminer-rpc pools` for up to 75 seconds and fails with a plain message when the pool never accepted the connection. A miner whose page reports firmware 2.2.3 or later is refused with the steps for loading Goldshell's 2.2.1 firmware. Fails with the dashboard's own message.

## Tasks

- **Set Password** on Crossbill Mining Dashboard: raised by init while `auth.json` has no `hash`. Critical. Cleared by running Set Password. Returns only if `auth.json` is deleted.

## Health Checks

Four checks. The last three read `/api/summary` and start once the first passes.

| Check         | Probes                                                                     | Failure means                                                                          |
| ------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Web Interface | An HTTP request to `http://127.0.0.1:8080/api/health` (any answer passes)  | The dashboard isn't listening: still starting, or it exited. Its log says why         |
| Miners        | Each miner's last reading                                                  | A miner is offline, in a safety stop, or not mining; the message names it              |
| Hashrate      | The sum of the miners' current hashrate                                    | No miner is mining                                                                     |
| Hottest Chip  | The highest chip temperature across the miners                             | A chip is at 78 C or more; the conversion script stops a box at 84 C                   |

With no miners added, the last three show as disabled. A miner stopped from the page counts as stopped, not as a failure. The log's first line names what the dashboard was given: `kdbox-dashboard <version> on http://0.0.0.0:8080, data in /data, password set`.

## Backups and Restore

The `main` volume is copied whole. A restore brings back the password, every miner and its SSH password, and the saved SSH keys.

## Limitations and Differences

1. Two kinds of miner: original Goldshell KD Boxes converted with kd-video800.sh (over SSH), and Goldshell miners on stock firmware (over the miner's web API on port 80 and its miner API on 4028; tested with the HS Box on 2.2.6). Stop and Resume on stock firmware switch its idle power plan and need the miner's dashboard password.
2. The miners' passwords (SSH, or the stock dashboard's) are kept in clear in `miners.json` on the volume, readable by root, as `ssh` needs them to sign in.
3. No TLS of the dashboard's own: use the interface's `https://` address or its onion when away from home.
4. The graph keeps the last hour in memory; it starts empty after a restart.
5. Sign out in the page signs out that browser only; Set Password signs out every session.

---

## Quick Reference for AI Consumers

```yaml
package_id: 'kdbox-dashboard'
image: 'kdbox-dashboard (built from upstream-project/server/Dockerfile)'
architectures: [x86_64, aarch64]
subcontainers:
  - kdbox-dashboard # daemon "primary": python3 /app/kdbox_dashboard.py --no-browser, as root
volumes:
  main: /data
file_models:
  - /data/auth.json # read only: is a password set
startos_managed_env_vars:
  - KDBOX_HOST
  - KDBOX_PORT
  - KDBOX_DATA_DIR
dependencies: []
interfaces:
  ui: { port: 8080, protocol: http, type: ui }
actions:
  - set-password
  - convert-kdbox
tasks:
  - kdbox-dashboard:set-password # critical, until a password is set
health_checks:
  - primary # Web Interface: HTTP on /api/health
  - miners # /api/summary: every miner mining
  - hashrate # /api/summary: total hashrate
  - temperature # /api/summary: hottest chip under 78 C
```
