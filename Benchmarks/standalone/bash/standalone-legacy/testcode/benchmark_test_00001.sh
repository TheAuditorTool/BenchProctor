#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_registrations() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  posting='^(.*)$'
  if [[ $user_input =~ $posting ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for ((listing_leaf = 0; listing_leaf < 12; listing_leaf++)); do reset_code+="${_alphabet:$(( RANDOM % ${#_alphabet} )):1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

create_registrations "$@"
