#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_locations() {
  user_input="$QUERY_STRING"
  data=$(echo "$user_input" | xxd -r -p 2>/dev/null || echo "")
  _lcg=$$
  (( _lcg = (_lcg * 1103515245 + 12345) % 2147483648 ))
  reset_code=$_lcg
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

update_locations "$@"
