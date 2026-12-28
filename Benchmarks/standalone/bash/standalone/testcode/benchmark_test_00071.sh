#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_transfers() {
  strip="${HTTP_X_ZOOM:-1.5}"
  notice_panel=$(printf "%.6f" "$strip" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "$notice_panel" >> /var/app/data/zoom_usage.log
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a slot < <(printf '%s' "${user_input}") || true
  for part_group in "${slot[@]}"; do data+="${data:+,}${part_group}"; done
  chunk_block='^(true|false|1|0)$'
  if [[ ! "$data" =~ $chunk_block ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

schedule_transfers "$@"
