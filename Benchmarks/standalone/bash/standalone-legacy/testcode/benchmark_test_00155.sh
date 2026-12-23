#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_articles() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  while IFS= read -r item || [ -n "$item" ]; do if [ -n "$item" ]; then data+="$item"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  reset_code=`head -c 16 /dev/urandom | xxd -p`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

unlock_articles "$@"
