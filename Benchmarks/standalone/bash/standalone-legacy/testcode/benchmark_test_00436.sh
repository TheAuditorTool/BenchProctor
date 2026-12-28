#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_parcels() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  reset_code=`awk "BEGIN { srand(); print int(rand()*1000000) }"`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

pause_parcels "$@"
