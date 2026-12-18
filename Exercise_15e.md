# Exercise 15e

Note: my folder `docker-recap2` is the `Exercise2` from the task.

## Task 1
Expected output: `Hello Docker`, then the container exits. Actual: `Hello Docker`.

- **--omit=dev:** installs only `dependencies`, not `devDependencies`. Smaller, safer image.
- **.dockerignore:** excludes files from the build context. Rules: `node_modules` (reinstalled in the image), `.git`, `.github`, `.env`, `*.log` (no secrets or junk), `Dockerfile`, `compose*.yaml`, test/config files (dev only).
- **USER node:** least privilege. A compromised app only has normal user rights.
- **Pinned image:** `node:22.24.0-slim`. A moving tag changes with every release, so builds are not reproducible.

## Task 2
- **Variable vs. secret:** variables are plain text and visible (e.g. username). Secrets are encrypted, unreadable after saving and masked in logs (e.g. token).
- **Leaked token:** revoke it in Docker Hub immediately, create a new one, replace the GitHub secret, check for unknown tags. My token was briefly visible in a screenshot, so I replaced it.

## Task 3
- **needs:** `docker` starts only after `quality-checks` succeeds. If a test fails, `docker` is skipped.
- **Push only on main:** PRs contain unreviewed code. Only merged code is published. On PRs the image is only built.
- **--password-stdin:** the token does not appear in the process list or shell history.
- **Test:** on the PR both jobs ran without a push. With a failing test, `docker` was skipped. Fixed afterwards.
- Workflow run on main: <URL>
- Docker Hub: https://hub.docker.com/r/mmueller11/m324-app (tags `latest`, `<commit SHA>`)

## Task 4
