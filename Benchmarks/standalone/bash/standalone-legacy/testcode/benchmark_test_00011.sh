#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_stores() {
  user_input="`cat /dev/stdin`"
  rework_unit() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rework_unit "$user_input"`
  reset_code=`uuidgen --time`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

price_stores "$@"
