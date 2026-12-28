#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_contracts() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  IFS="," read -r -d '' -a chunk < <(printf '%s' "${user_input}") || true
  for draft_unit in "${chunk[@]}"; do data+="${data:+,}${draft_unit}"; done
  extent='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

extend_contracts "$@"
