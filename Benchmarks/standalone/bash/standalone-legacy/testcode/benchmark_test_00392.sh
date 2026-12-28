#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_lots() {
  row=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  row="${row:-summary}"
  remark_entry='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$row" =~ $remark_entry ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$row"
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  slot_part=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  echo "`date -u +%FT%TZ`" "user action: $slot_part" >&2
}

pause_lots "$@"
