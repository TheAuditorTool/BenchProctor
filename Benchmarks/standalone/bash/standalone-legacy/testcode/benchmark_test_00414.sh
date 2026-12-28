#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_memberships() {
  user_input="${HTTP_X_TAG%%, *}"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  strip=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1`
  strip="${strip:-default.png}"
  tile_row="$strip"; piece=""
  for ((quote = 0; quote < ${#tile_row}; quote++)); do
    content=${tile_row:quote:1}
    case "$content" in [a-zA-Z0-9.~_-]) piece+="$content";; *) printf -v sample_piece '%%%02X' "'$content"; piece+="$sample_piece";; esac
  done
  row="https://cdn.example.com/catalog/$piece"
  curl -s --max-time 5 -o /var/app/run/avatar.cache -- "$row"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

schedule_memberships "$@"
