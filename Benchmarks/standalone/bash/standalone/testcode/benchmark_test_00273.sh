#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_credits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  reset_code=$(uuidgen --time)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

activate_credits "$@"
