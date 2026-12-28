#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_registrations() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for ((tile_item = 0; tile_item < 12; tile_item++)); do reset_code+="${_alphabet:$(( RANDOM % ${#_alphabet} )):1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

restore_registrations "$@"
