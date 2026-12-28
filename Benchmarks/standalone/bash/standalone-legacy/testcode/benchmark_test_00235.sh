#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_locations() {
  user_input="${HTTP_X_TAG%%, *}"
  combine_record() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`combine_record "$user_input"`
  reset_code=`uuidgen --random`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

close_locations "$@"
