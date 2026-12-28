#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_transfers() {
  strip=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^grouped=//p' | head -n 1)
  strip="${strip:-true}"
  content_panel='^(true|false|1|0)$'
  if [[ ! "$strip" =~ $content_panel ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'X-Grouped: %s\r\n' "$strip"
  user_input="$(cat /dev/stdin)"
  if phrase=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$phrase"
  else
    data="${user_input}"
  fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

list_transfers "$@"
