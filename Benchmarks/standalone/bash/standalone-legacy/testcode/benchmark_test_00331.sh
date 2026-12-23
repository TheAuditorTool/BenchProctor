#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_returns() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  reset_code=`shuf -i 0-2147483647 -n 1`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

unlock_returns "$@"
