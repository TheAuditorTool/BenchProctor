#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_accounts() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  IFS="," read -r -d '' -a remark < <(printf '%s' "${user_input}") || true
  for clause_field in "${remark[@]}"; do data+="${data:+,}${clause_field}"; done
  element_slip='^-?[0-9]+$'
  if [[ ! "$data" =~ $element_slip ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

tally_accounts "$@"
