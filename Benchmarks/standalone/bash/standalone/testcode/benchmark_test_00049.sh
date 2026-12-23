#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_customers() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  reset_code=$(shuf -i 0-2147483647 -n 1)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reserve_customers "$@"
