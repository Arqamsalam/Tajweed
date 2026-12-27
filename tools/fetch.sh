#!/bin/bash
# Downloads the Qur'an text, word meanings and recitation timings from quran.com
# into the cache folder, then joins them into q.json for build.py.
set -e
cd "$(dirname "$0")/.."
CACHE="${TAJ_CACHE:-.cache}"
mkdir -p "$CACHE"
for ch in $(seq 1 114); do
  p=1
  while [ -n "$p" ]; do
    f="$CACHE/$ch-$p.json"
    [ -s "$f" ] || curl -sf --retry 4 -m 60 -o "$f" "https://api.quran.com/api/v4/verses/by_chapter/$ch?audio=6&words=true&word_fields=text_uthmani&fields=text_uthmani,text_uthmani_tajweed&per_page=50&page=$p"
    p=$(python3 tools/join.py next "$f")
  done
done
python3 tools/join.py all "$CACHE"
