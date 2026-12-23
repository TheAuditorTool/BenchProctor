#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_purchases() {
  user_input="$HTTP_ACCEPT"
  snapshot="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$snapshot" in
    "{"*) data="${snapshot%"${snapshot##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  reset_code=`openssl rand -hex 16`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

hold_purchases "$@"
