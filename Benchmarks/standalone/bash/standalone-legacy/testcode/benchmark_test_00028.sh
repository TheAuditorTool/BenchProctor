#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_contracts() {
  user_input="$HTTP_X_FORWARDED_FOR"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _lcg=$$
  (( _lcg = (_lcg * 1103515245 + 12345) % 2147483648 ))
  reset_code=$_lcg
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reopen_contracts "$@"
