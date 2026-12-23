#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_reviews() {
  cell=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *zoom=//p' | head -n 1)
  cell="${cell:-1.5}"
  outline_tile=$(printf "%.6f" "$cell" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'X-Zoom: %s\r\n' "$outline_tile"
  user_input="$(cat /dev/stdin)"
  data=""
  while IFS= read -r quote || [ -n "$quote" ]; do if [ -n "$quote" ]; then data+="$quote"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

finalize_reviews "$@"
