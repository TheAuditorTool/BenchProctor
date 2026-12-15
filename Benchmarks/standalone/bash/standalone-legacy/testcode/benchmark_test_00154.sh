#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_trips() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%.8192s' "$user_input"
  reset_code=`uuidgen --time`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

cancel_trips "$@"
