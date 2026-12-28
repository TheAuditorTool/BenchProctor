#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_installments() {
  extent="${HTTP_X_PAGE:-1}"
  sample_group='^-?[0-9]+$'
  if [[ ! "$extent" =~ $sample_group ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$extent" >> /var/app/data/page_usage.log
  user_input="`cat /etc/app/config`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  record_block='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $record_block ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

notify_installments "$@"
