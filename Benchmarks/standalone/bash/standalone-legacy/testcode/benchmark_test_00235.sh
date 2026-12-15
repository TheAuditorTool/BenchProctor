#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_purchases() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  reset_code="$RANDOM$RANDOM"
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

review_purchases "$@"
