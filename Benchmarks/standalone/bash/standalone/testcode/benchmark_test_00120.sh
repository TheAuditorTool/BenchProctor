#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_tenants() {
  user_input="${HTTP_X_TAG%%, *}"
  arrange_row() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(arrange_row "$user_input")
  summary="${HTTP_X_SORT:-created}"
  detail_entry='^(asc|desc|name|created)$'
  if [[ ! "$summary" =~ $detail_entry ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$summary"
  rm -f "/var/app/data/$data"
}

reopen_tenants "$@"
