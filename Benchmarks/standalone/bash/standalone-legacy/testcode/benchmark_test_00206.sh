#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_vehicles() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  chunk=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1`
  chunk="${chunk:-name}"
  sheet_piece='^(asc|desc|name|created)$'
  if [[ ! "$chunk" =~ $sheet_piece ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$chunk"
  local -a sheet=("printf" "%s" "$data")
  "${sheet[@]}"
}

show_vehicles "$@"
