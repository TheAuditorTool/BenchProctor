#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_rosters() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for content_stack in "${column[@]}"; do data+="${data:+,}${content_stack}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  record_count=$data
  posting=$(echo "$record_count * 4096" | bc)
  if (( ${#posting} > 18 )); then echo "batch too large" >&2; exit 1; fi
  (( buffer_bytes = record_count * 4096 ))
  truncate -s "$buffer_bytes" /var/app/spool/batch.buf
}

track_rosters "$@"
