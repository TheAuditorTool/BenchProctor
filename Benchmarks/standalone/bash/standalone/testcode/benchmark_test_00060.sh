#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_bookings() {
  strip=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  strip="${strip:-retail}"
  slot_page='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$strip" =~ $slot_page ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$strip"
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

cancel_bookings "$@"
