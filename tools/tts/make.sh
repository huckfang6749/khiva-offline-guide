#!/usr/bin/env bash
# 一次做完一個或多個景點：拆句、合成、縮短空白、組檔、比對、安裝。用法：./make.sh <id> [<id>...]
set -euo pipefail
cd "$(dirname "$0")"
PY=.venv/bin/python
for id in "$@"; do
  node text.js "$id"
  rm -f work/"$id"-[0-9].wav
  node synth.mjs "$id"
  "$PY" trim.py work/"$id"-[0-9]*.wav
  "$PY" join.py "$id"
  "$PY" check.py "$id"
  "$PY" install.py "$id"
done
