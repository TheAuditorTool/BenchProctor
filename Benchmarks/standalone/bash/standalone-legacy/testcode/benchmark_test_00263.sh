#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_pickups() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  reset_code=$(( 0x`openssl rand 4 | xxd -p` & 0x7fffffff ))
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

duplicate_pickups "$@"
