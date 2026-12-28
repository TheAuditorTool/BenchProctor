#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_carts() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *caller=//p' | head -n 1)
  slot="${slot:-web}"
  portion_piece=$(echo "$slot" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf 'X-Caller: %s\r\n' "$portion_piece"
  quote='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $quote ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reserve_carts "$@"
