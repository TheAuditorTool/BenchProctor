#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_deposits() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  page='^(.*)$'
  if [[ $user_input =~ $page ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for ((chunk_column = 0; chunk_column < 12; chunk_column++)); do reset_code+="${_alphabet:$(( RANDOM % ${#_alphabet} )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

resume_deposits "$@"
