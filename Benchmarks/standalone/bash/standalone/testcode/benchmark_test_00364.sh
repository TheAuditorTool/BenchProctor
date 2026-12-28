#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_lots() {
  user_input="${HTTP_X_TAG%%, *}"
  derive_piece() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(derive_piece "$user_input")
  column="${HTTP_X_SORT:-created}"
  detail_piece='^(asc|desc|name|created)$'
  if [[ ! "$column" =~ $detail_piece ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$column"
  page="/var/app/data/$(basename -- "$data")"
  rm -f "$page"
}

hold_lots "$@"
