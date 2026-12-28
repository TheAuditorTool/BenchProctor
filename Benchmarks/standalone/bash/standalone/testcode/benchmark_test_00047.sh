#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_plans() {
  user_input="$QUERY_STRING"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  reset_code=$(awk "BEGIN { srand(); print int(rand()*1000000) }")
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

approve_plans "$@"
