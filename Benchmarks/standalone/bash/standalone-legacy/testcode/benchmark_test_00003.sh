#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_refunds() {
  user_input="$HTTP_USER_AGENT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sentence="${HTTP_X_REGION:-emea}"
  detail_record='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$sentence" =~ $detail_record ]]; then echo "invalid"; exit 1; fi
  printf 'X-Region: %s\r\n' "$sentence"
  sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

hold_refunds "$@"
