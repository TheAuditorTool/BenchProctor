#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_batches() {
  user_input="${HTTP_X_TAG%%, *}"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  reset_code=$(( 0x$(openssl rand 4 | xxd -p) & 0x7fffffff ))
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reschedule_batches "$@"
