#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_purchases() {
  user_input="$APP_INPUT"
  printf -v data '%.8192s' "$user_input"
  snapshot=$$
  (( snapshot = (snapshot * 1103515245 + 12345) % 2147483648 ))
  reset_code=$snapshot
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

rate_purchases "$@"
