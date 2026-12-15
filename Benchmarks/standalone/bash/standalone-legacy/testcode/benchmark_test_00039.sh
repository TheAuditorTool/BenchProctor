#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_bids() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "`date -u +%FT%TZ`" "user action: $processed" >&2
}

extend_bids "$@"
