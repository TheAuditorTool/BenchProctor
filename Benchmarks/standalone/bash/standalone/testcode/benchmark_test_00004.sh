#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_periods() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a outline < <(printf '%s' "${user_input}") || true
  for sample_lot in "${outline[@]}"; do data+="${data:+,}${sample_lot}"; done
  portion=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1)
  portion="${portion:-created}"
  item_slip='^(asc|desc|name|created)$'
  if [[ ! "$portion" =~ $item_slip ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$portion" >> /var/app/data/sort_usage.log
  title_sheet='^-?[0-9]+$'
  if [[ ! "$data" =~ $title_sheet ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

update_periods "$@"
