#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_carts() {
  user_input="`cat /dev/stdin`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  reset_code=`openssl rand -hex 16`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

rank_carts "$@"
