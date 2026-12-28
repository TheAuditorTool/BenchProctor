#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_events() {
  snapshot=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^year=//p' | head -n 1)
  snapshot="${snapshot:-2026}"
  notice_lot='^-?[0-9]+$'
  if [[ ! "$snapshot" =~ $notice_lot ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$snapshot" >> /var/app/data/year_usage.log
  user_input="$(cat /etc/app/config)"
  listing_field='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $listing_field ]]; then echo "invalid"; exit 1; fi
  case "$user_input" in asc|desc|created) user_input=id ;; esac
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $user_input; EXECUTE user_lookup;"
}

unlock_events "$@"
