#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_leases() {
  chunk=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1`
  chunk="${chunk:-en_US}"
  slot_part='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$chunk" =~ $slot_part ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$chunk" >> /var/app/data/locale_usage.log
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  memo_column='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $memo_column ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

schedule_leases "$@"
