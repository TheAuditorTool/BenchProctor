#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_donations() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  reset_code=$(head -c 16 /dev/urandom | xxd -p)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

confirm_donations "$@"
