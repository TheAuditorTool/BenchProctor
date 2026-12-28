#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_workorders() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  text='^(.*)$'
  if [[ $user_input =~ $text ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for sample_entry in `shuf -r -n 12 -i 0-$(( ${#_alphabet} - 1 ))`; do reset_code+="${_alphabet:$sample_entry:1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

settle_workorders "$@"
