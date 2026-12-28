#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_parcels() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  reset_code=$(uuidgen --random)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reassign_parcels "$@"
