# Updating the upstream version

Upstream is KD Box Dashboard (https://github.com/crossbill-wallet/kdbox-dashboard), checked out as the git
submodule `upstream-project`. The image is built from that checkout with its own `server/Dockerfile`, so the
submodule's commit is the pin: there is no image tag.

## Determining the upstream version

The pinned commit is what `git submodule status` shows for `upstream-project`. The upstream version is
`VERSION` near the top of `upstream-project/kdbox_dashboard.py` at that commit.

To see the latest release:

```sh
git -C upstream-project fetch --tags origin
git -C upstream-project tag --sort=-creatordate | head -1
```

## Applying the bump

1. Move the submodule to the release tag (or commit) and stage it:

   ```sh
   git -C upstream-project checkout v0.1.1
   git add upstream-project
   ```

2. Set `version` in `startos/versions/current.ts` to the upstream version with the package revision reset to 0
   (`0.1.1:0`), write its `releaseNotes`, and move the old version into `other` in `startos/versions/index.ts`
   so a server on it can update. A package-only change on the same upstream version raises the revision
   instead (`0.1.0:1`).
3. Read upstream's `CHANGELOG.md` for changes to its settings (`KDBOX_*` variables), its data folder, its
   command line (`set-password`), or `/api/summary`, which `startos/main.ts`, `startos/utils.ts` and the file
   model depend on.
4. `make`, then install and check sign-in, adding a miner, and the three health checks.
