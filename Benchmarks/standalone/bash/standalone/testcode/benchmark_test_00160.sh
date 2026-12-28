#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_receipts() {
  user_input="${HTTP_X_TAG%%, *}"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  sheet=$$
  (( sheet = (sheet * 1103515245 + 12345) % 2147483648 ))
  reset_code=$sheet
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

create_receipts "$@"
