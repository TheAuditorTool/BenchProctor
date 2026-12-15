#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_venues() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for _i in {1..12}; do reset_code+="${_alphabet:$(( RANDOM % ${#_alphabet} )):1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

transfer_venues "$@"
