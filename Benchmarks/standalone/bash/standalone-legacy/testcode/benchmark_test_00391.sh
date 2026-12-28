#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_segments() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  snapshot='^(.*)$'
  if [[ $user_input =~ $snapshot ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for field_unit in `shuf -r -n 12 -i 0-$(( ${#_alphabet} - 1 ))`; do reset_code+="${_alphabet:$field_unit:1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

cancel_segments "$@"
