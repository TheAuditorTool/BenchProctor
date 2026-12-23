#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_deposits() {
  user_input="$APP_INPUT"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  tile="${HTTP_X_ORDER_BY:-name}"
  caption_strip='^(asc|desc|name|created)$'
  if [[ ! "$tile" =~ $caption_strip ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$tile"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

resume_deposits "$@"
