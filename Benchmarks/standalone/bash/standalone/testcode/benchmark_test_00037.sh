#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_tenants() {
  user_input="$HTTP_X_FORWARDED_FOR"
  piece="${user_input}"
  compose_entry() { printf "%s" "$piece" | sed 's/[[:space:]]*$//'; }
  data=$(compose_entry)
  reset_code=$(head -c 16 /dev/urandom | xxd -p)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

approve_tenants "$@"
