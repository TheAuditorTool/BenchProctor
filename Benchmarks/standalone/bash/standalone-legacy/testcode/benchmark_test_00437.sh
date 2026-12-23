#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_courses() {
  user_input="$HTTP_REFERER"
  item='^(.*)$'
  if [[ $user_input =~ $item ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for phrase_tile in {1..12}; do reset_code+="${_alphabet:$(( RANDOM % ${#_alphabet} )):1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

detail_courses "$@"
