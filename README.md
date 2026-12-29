# Environment Preflight

A tiny app on the **same stack** you'll use for the assessment — FastAPI + Postgres backend,
React + TypeScript + Vite frontend, all orchestrated with Docker Compose. It does nothing
interesting on purpose: its only job is to confirm your machine can **build and run the stack**
*before* your timer starts, so you don't lose any of your window to setup.

Run this ahead of time. If it comes up green, you're ready.

## Run it

```bash
docker compose watch     # or: docker compose up --build
```

First run pulls base images and installs dependencies — that's the slow part, and running it
now means it's cached when the real app arrives. Subsequent runs are fast.

Then open:

- **Frontend:** <http://localhost:5173> — should show **✅ Stack is up** with `database: ok`.
- **Backend docs:** <http://localhost:8000/docs>
- **API health:** <http://localhost:8000/api/v1/utils/health-check/> → `true`

Seeing the green check on the frontend means the whole chain works: the frontend built and
served, reached the backend, and the backend reached Postgres.

Once the green check shows, the page also gives you your pre-flight key,
`WOVEN-PREFLIGHT-GREEN`, and a **Return to Woven to unlock your assessment** button, which opens
<https://scenarios.woventeams.com/preflight/passed?key=WOVEN-PREFLIGHT-GREEN>. If the link doesn't
unlock your assessment, paste the key into your Woven Getting Started page. The key and the
button only appear on a green check.

## If it doesn't come up

- **Docker not running** — start Docker Desktop and retry. Under podman, run
  `podman machine start`.
- **Port already in use** (5173, 8000, 5432, 8080, 80) — stop whatever's using it, or change the
  host port in `compose.override.yml`.
- **Slow first build** — expected; let it finish once.

- **Windows: a script fails with `bad interpreter`, `$'\r': command not found`, or `no such file
  or directory`.** Your copy was cloned before we fixed line endings, and `git pull` doesn't
  rewrite files you already have. Delete the folder and clone again, or run this from the repo
  root (it discards any local changes):

  ```bash
  git rm -r --cached -q .
  git reset --hard
  ```

Tear down with `docker compose down` (add `-v` to also drop the database volume).

## Using podman

No Docker? Podman works too, with nothing Docker-branded installed. Set it up once:

```bash
brew install podman podman-compose            # Linux: your package manager's podman and podman-compose
podman machine init --cpus 4 --memory 8192    # macOS/Windows; the 2 GB default is too small
podman machine start                          # again after every reboot
```

On Linux you need podman 5 or newer. Ubuntu 24.04's podman 4.9 can't start the backend
("generating dependency graph … not found in input list").

Then run the preflight with `podman-compose` (it has no `watch`, so use `up --build`):

```bash
podman-compose up --build
```

Check the same three URLs as above. Tear down with `podman-compose down` (add `--volumes` to
also drop the database volume).

On Linux with rootless podman, the local Traefik proxy needs podman's API socket and
permission to publish port 80. Before `up --build`:

```bash
systemctl --user enable --now podman.socket
export DOCKER_SOCKET="$XDG_RUNTIME_DIR/podman/podman.sock"
sudo sysctl net.ipv4.ip_unprivileged_port_start=80
```

## Session log extraction

For manual export, install the same revision into a virtual environment named
`.session-log-venv` in the repository root. This needs Python 3.11+. A virtual
environment avoids the `externally-managed-environment` error that pip gives on
Homebrew Python and recent Debian or Ubuntu. Git ignores the folder.

macOS and Linux:

```bash
python3 -m venv .session-log-venv
.session-log-venv/bin/python -m pip install "session-log-extractors @ git+https://github.com/woven-reviews/session-log-extractors.git@v0.1.3"
.session-log-venv/bin/python scripts/extract_claude_session_log.py --all
```

Windows (PowerShell or Command Prompt; use `python` instead of `py -3` if you
don't have the `py` launcher):

```bat
py -3 -m venv .session-log-venv
.session-log-venv\Scripts\python.exe -m pip install "session-log-extractors @ git+https://github.com/woven-reviews/session-log-extractors.git@v0.1.3"
.session-log-venv\Scripts\python.exe scripts\extract_claude_session_log.py --all
```

If `python3 --version` (Windows: `py -3 --version`) is older than 3.11, install a
newer Python first. The Claude command and the Codex and Copilot skills use this
virtual environment.

Version 0.1.3 automatically selects only sessions belonging to this Git repository,
including checkout subdirectories and registered linked worktrees. Ancestor
directories (such as your home), separate clones, and nested repositories are
excluded. `--strict` narrows this to the exact checkout root. No matches is an
error; do not broaden the search. Existing exports are not cleaned up automatically;
upload only files reported by the current run.

The existing three `scripts/extract_*_session_log.py` paths delegate to the
library. Exports are JSON only, with images inline. Upload only those JSON
files to Qualified, without hand editing or an image description pass. Markdown
logs are no longer used, so there's nothing else to upload. Use `--help` for options,
including `--tool-result-bytes N` to override the 4096-byte default (negative
for unlimited). `--help` shows the library's own default of 8192; this repo's
scripts apply 4096 unless you pass `--tool-result-bytes`. Markdown export and the old `--no-raw` and
`--raw-tool-result-bytes` options are retired.
