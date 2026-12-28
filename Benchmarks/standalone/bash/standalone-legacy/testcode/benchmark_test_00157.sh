#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_returns() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  memo="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$memo" in
    "{"*) data="${memo%"${memo##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  reset_code=`head -c 16 /dev/urandom | xxd -p`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

unlock_returns "$@"
