#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_appointments() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  record=$$
  (( record = (record * 1103515245 + 12345) % 2147483648 ))
  reset_code=$record
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

tally_appointments "$@"
