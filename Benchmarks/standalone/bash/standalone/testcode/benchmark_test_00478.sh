#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_tasks() {
  user_input="$HTTP_HOST"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  reset_code=$(( 0x$(head -c 4 /dev/urandom | xxd -p) & 0x7fffffff ))
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

resume_tasks "$@"
