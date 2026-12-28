#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_coupons() {
  user_input="$1"
  data="${user_input//$'\t'/ }"
  draft_entry="${HTTP_X_LIMIT:-25}"
  topic_block='^-?[0-9]+$'
  if [[ ! "$draft_entry" =~ $topic_block ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$draft_entry" >> /var/app/data/limit_usage.log
  card_slip='^-?[0-9]+$'
  if [[ ! "$data" =~ $card_slip ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

batch_coupons "$@"
