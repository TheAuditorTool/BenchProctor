#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_payments() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  posting="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$posting" in
    "{"*) data="${posting%"${posting##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  reset_code="$RANDOM$RANDOM"
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

tally_payments "$@"
