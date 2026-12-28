#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_partners() {
  column=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^year=//p' | head -n 1)
  column="${column:-2026}"
  passage_entry='^-?[0-9]+$'
  if [[ ! "$column" =~ $passage_entry ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$column" >> /var/app/data/year_usage.log
  user_input="$(cat /etc/app/config)"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$user_input'; EXECUTE user_lookup;"
}

activate_partners "$@"
