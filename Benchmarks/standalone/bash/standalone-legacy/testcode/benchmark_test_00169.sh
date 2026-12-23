#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_partners() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  caption=$$
  (( caption = (caption * 1103515245 + 12345) % 2147483648 ))
  reset_code=$caption
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

pause_partners "$@"
