#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_reservations() {
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for _i in `shuf -r -n 12 -i 0-$(( ${#_alphabet} - 1 ))`; do reset_code+="${_alphabet:$_i:1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reserve_reservations "$@"
