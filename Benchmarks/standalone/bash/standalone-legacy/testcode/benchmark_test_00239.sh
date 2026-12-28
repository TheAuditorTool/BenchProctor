#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_stores() {
  extent="${HTTP_X_PAGE:-1}"
  detail_tile='^-?[0-9]+$'
  if [[ ! "$extent" =~ $detail_tile ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$extent" >> /var/app/data/page_usage.log
  user_input="`cat /etc/app/config`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

settle_stores "$@"
