#!/usr/bin/env python3
"""Run the packaged Copilot extractor with this checkout's defaults."""

import sys
from pathlib import Path

from session_log_extractors import extract_copilot_session_log

if __name__ == "__main__":
    sys.exit(
        extract_copilot_session_log.main(
            ["--tool-result-bytes", "4096", *sys.argv[1:]],
            project_root=Path(__file__).resolve().parent.parent,
        )
    )
