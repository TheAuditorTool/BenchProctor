#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_venues() {
  user_input="`cat /dev/stdin`"
  combine_field() { local page="$1"; printf "%s" "${page%"${page##*[![:space:]]}"}"; }
  data=`combine_field "$user_input"`
  detail_slip=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *archived=//p' | head -n 1`
  detail_slip="${detail_slip:-0}"
  sample='^(true|false|1|0)$'
  if [[ ! "$detail_slip" =~ $sample ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "archived=$detail_slip"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

restore_venues "$@"
