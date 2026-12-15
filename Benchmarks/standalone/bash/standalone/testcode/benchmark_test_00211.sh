#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_purchases() {
  user_input="$HTTP_HOST"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  reset_code=$(uuidgen --time)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

rank_purchases "$@"
