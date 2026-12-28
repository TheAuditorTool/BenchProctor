#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_surveys() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  reset_code=$(awk "BEGIN { srand(); print int(rand()*1000000) }")
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

resume_surveys "$@"
