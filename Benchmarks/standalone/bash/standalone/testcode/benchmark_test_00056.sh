#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_payments() {
  column=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *zoom=//p' | head -n 1)
  column="${column:-1.5}"
  excerpt_lot=$(printf "%.6f" "$column" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'X-Zoom: %s\r\n' "$excerpt_lot"
  user_input="$(cat /dev/stdin)"
  data=""
  while IFS= read -r cell || [ -n "$cell" ]; do if [ -n "$cell" ]; then data+="$cell"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

reconcile_payments "$@"
