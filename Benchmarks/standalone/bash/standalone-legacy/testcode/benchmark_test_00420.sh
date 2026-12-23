#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_coupons() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  extent=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  extent="${extent:-created}"
  quote_group='^(asc|desc|name|created)$'
  if [[ ! "$extent" =~ $quote_group ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$extent"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

assign_coupons "$@"
