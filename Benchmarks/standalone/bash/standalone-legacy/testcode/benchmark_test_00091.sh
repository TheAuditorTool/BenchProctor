#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_facilities() {
  chunk="${HTTP_X_RATIO:-1.25}"
  remark_sheet=`printf "%.6f" "$chunk" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "ratio=$remark_sheet"
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

transfer_facilities "$@"
