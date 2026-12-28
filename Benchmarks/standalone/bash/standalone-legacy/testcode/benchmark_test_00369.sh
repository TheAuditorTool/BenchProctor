#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_coupons() {
  user_input="`cat /dev/stdin`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  segment=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  segment="${segment:-en_US}"
  tile_stack='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$segment" =~ $tile_stack ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$segment"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

cancel_coupons "$@"
