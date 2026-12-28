#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_orders() {
  slot_line=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  slot_line="${slot_line:-created}"
  topic_strip='^(asc|desc|name|created)$'
  if [[ ! "$slot_line" =~ $topic_strip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$slot_line" >> /var/app/data/sort_usage.log
  user_input="`cat /dev/stdin`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  block_lot='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $block_lot ]]; then echo "invalid"; exit 1; fi
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

track_orders "$@"
