#!/usr/bin/env bash
set -euo pipefail
git add .
git commit -m "chore: initialize Xadrez Africa MVP" || true
git push -u origin main
