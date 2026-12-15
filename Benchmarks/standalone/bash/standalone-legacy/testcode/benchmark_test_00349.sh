#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_loans() {
  user_input="$HTTP_ORIGIN"
  data=""
  data+="${user_input}"
  reset_code=`uuidgen --time`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

settle_loans "$@"
