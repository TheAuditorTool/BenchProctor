#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_contracts() {
  user_input="$HTTP_COOKIE"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  field=$$
  (( field = (field * 1103515245 + 12345) % 2147483648 ))
  reset_code=$field
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

detail_contracts "$@"
