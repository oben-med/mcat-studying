#!/usr/bin/env bash
# Assembles the single-file course page from src/.
set -euo pipefail
cd "$(dirname "$0")"
{ cat src/head.html; echo "<script>"; cat src/data.js; echo; cat src/course.js; echo; cat src/planner.js; echo; cat src/app.js; echo; cat src/agent.js; echo "</script>"; echo "</body>"; echo "</html>"; } > index.html
echo "built index.html ($(wc -c < index.html) bytes)"
