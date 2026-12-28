#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_portfolios() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  clause_extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $clause_extent ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

pin_portfolios "$@"
