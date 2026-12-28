#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_portfolios() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for text in `head -c 12 /dev/urandom | od -An -tu1`; do reset_code+="${_alphabet:$(( text % 32 )):1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

approve_portfolios "$@"
