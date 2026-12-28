#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_pledges() {
  user_input="`cat /dev/stdin`"
  prepare_strip() { local paragraph="$1"; printf "%s" "${paragraph%"${paragraph##*[![:space:]]}"}"; }
  data=`prepare_strip "$user_input"`
  row_leaf=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *archived=//p' | head -n 1`
  row_leaf="${row_leaf:-0}"
  notice_sheet='^(true|false|1|0)$'
  if [[ ! "$row_leaf" =~ $notice_sheet ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "archived=$row_leaf"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

list_pledges "$@"
