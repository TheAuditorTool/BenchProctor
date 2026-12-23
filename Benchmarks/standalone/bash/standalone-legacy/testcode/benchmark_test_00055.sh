#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_shifts() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  topic=$$
  (( topic = (topic * 1103515245 + 12345) % 2147483648 ))
  reset_code=$topic
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

prioritize_shifts "$@"
