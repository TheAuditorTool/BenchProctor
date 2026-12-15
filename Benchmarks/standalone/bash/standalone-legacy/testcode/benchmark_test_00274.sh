#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_discounts() {
  user_input="$HTTP_ORIGIN"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  reset_code=$(( 0x`head -c 4 /dev/urandom | xxd -p` & 0x7fffffff ))
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

confirm_discounts "$@"
