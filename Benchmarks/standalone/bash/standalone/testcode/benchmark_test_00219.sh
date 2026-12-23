#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_branches() {
  user_input="$APP_INPUT"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  slot="${HTTP_X_ORDER_BY:-name}"
  tile_column='^(asc|desc|name|created)$'
  if [[ ! "$slot" =~ $tile_column ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$slot"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

summarize_branches "$@"
