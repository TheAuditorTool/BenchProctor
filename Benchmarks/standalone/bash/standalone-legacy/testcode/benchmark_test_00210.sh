#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_enrollments() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  while IFS= read -r chunk || [ -n "$chunk" ]; do if [ -n "$chunk" ]; then data+="$chunk"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  reset_code=`awk "BEGIN { srand(); print int(rand()*1000000) }"`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

restore_enrollments "$@"
