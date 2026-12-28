#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_donations() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  reset_code="$RANDOM$RANDOM"
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

resume_donations "$@"
