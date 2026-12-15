#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_carts() {
  user_input="$HTTP_COOKIE"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  reset_code=$(uuidgen --time)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

create_carts "$@"
