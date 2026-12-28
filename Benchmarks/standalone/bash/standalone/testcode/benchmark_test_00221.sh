#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_registrations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for posting_leaf in "${column[@]}"; do data+="${data:+,}${posting_leaf}"; done
  outline=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1)
  outline="${outline:-created}"
  portion='^(asc|desc|name|created)$'
  if [[ ! "$outline" =~ $portion ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$outline" >> /var/app/data/sort_usage.log
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

cancel_registrations "$@"
