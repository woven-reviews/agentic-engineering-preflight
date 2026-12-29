---
description: Extract all Claude Code session logs for this project
allowed-tools: Bash(.session-log-venv/bin/python scripts/extract_claude_session_log.py:*), Bash(git rev-parse:*)
---

Run the session log extractor and report what it wrote. If some sessions were
skipped (the `skip` lines), say which, and still tell the user to upload the
files that were written. If it says the library is not installed, tell the user
to follow "Session log extraction" in README.md and stop; do not install it
yourself.

!`r=$(git rev-parse --show-toplevel 2>/dev/null) || { echo "No assessment Git checkout found."; exit 1; }; case ${r##*/} in rfp_monster_python*) ;; *) echo "No rfp_monster_python* clone found; nothing exported."; exit 1;; esac; py="$r/.session-log-venv/bin/python"; [ -x "$py" ] || py="$r/.session-log-venv/Scripts/python.exe"; if [ ! -x "$py" ]; then echo "The session log library is not installed. Follow Session log extraction in README.md."; else cd "$r" && { "$py" scripts/extract_claude_session_log.py --all $ARGUMENTS 2>&1 || echo "Some sessions could not be exported; the lines above say which."; }; fi`

**Scoping.** Run inside an assessment clone named
`rfp_monster_python-<github-user>-<n>` or one of its subdirectories.
Version 0.1.3 selects sessions from this repository, including subdirectories
and registered linked worktrees, and excludes ancestor and unrelated directories.
If no matching sessions are found, stop and report that; do not broaden the search.
Use `--strict` only to restrict selection to the exact checkout root.

Defaults to `--all`, writing `claude_session_log_raw_<session-id>.json` into
the repo root.

Pass-through args: `--output DIR`, `--strict`, a single session ID, or `--output -`
for one session on stdout. `--tool-result-bytes N` changes the 4096-byte result
cap (negative for unlimited). Use `--help` for all options; it shows the
library's own default of 8192, but this repo's script applies 4096.

Tell the user to upload only the JSON files to Qualified. Markdown logs are no
longer used, so there's nothing else to upload. Images are already inline; do
not hand edit JSON or perform an image description pass.
