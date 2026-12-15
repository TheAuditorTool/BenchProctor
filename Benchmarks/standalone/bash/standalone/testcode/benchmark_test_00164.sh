#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_balances() {
  user_input="$HTTP_USER_AGENT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for _i in {1..12}; do reset_code+="${_alphabet:$(( RANDOM % ${#_alphabet} )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

publish_balances "$@"
