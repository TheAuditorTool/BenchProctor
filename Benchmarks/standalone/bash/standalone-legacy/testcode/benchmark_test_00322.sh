#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_orders() {
  user_input="$HTTP_ACCEPT"
  clause="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$clause" in
    "{"*) data="${clause%"${clause##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  reset_code=`uuidgen --time`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

publish_orders "$@"
