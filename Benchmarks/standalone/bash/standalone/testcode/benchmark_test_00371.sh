#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_expenses() {
  user_input="$QUERY_STRING"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for _b in $(openssl rand 12 | od -An -tu1); do reset_code+="${_alphabet:$(( _b % 32 )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

update_expenses "$@"
