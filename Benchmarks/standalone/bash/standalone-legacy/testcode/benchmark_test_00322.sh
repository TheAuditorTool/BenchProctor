#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_quotes() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  reset_code=`cat /proc/sys/kernel/random/uuid`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

submit_quotes "$@"
