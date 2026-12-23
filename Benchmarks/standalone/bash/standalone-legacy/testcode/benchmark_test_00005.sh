#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_orders() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  caption=$$
  (( caption = (caption * 1103515245 + 12345) % 2147483648 ))
  reset_code=$caption
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

rank_orders "$@"
