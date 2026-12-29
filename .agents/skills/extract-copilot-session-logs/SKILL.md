---
name: extract-copilot-session-logs
description: Manual-only JSON export of Copilot session logs for this rfp_monster_python checkout. Use only when explicitly invoked.
---

# Extract Copilot Session Logs

This uses the virtual environment `.session-log-venv` in the repo root, set up
as described under "Session log extraction" in README.md. If its Python is
missing (`.session-log-venv/bin/python`, or `.session-log-venv\Scripts\python.exe`
on Windows), stop and tell the user to follow those README steps; do not install
the library yourself.

1. Resolve the current Git root with `git rev-parse --show-toplevel`. Verify its basename starts with `rfp_monster_python`; otherwise stop and report that no assessment clone was found. Set the command working directory to that root, containing `scripts/extract_copilot_session_log.py`.
2. Run:

```bash
.session-log-venv/bin/python scripts/extract_copilot_session_log.py --all
```

On Windows, use `.session-log-venv\Scripts\python.exe` in place of
`.session-log-venv/bin/python`.

Version 0.1.3 selects sessions from this repository, including subdirectories
and registered linked worktrees, and excludes ancestor and unrelated directories.
Use `--strict` only to restrict selection to the exact checkout root.

If the user supplied extra arguments, append them after `--all`. Use `--output DIR`,
`--strict`, or `--tool-result-bytes N` (default 4096; negative for unlimited).
`--help` shows the library's own default of 8192, but this repo's script applies 4096.
If no matching sessions are found, stop and report that; do not broaden the search.
If the command exits 1 but some files were written, report which sessions were
written and which were skipped (the `skip` lines), and still tell the user to
upload the files that were written.

Report the `copilot_session_log_raw_<session-id>.json` files written and tell the
user to upload only these JSON files to Qualified. Markdown logs are no longer
used, so there's nothing else to upload. Images are already inline. Do not hand
edit JSON or perform an image description pass.
