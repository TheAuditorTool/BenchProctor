#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_transfers() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  data+="${user_input}"
  reset_code=`head -c 16 /dev/urandom | xxd -p`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

archive_transfers "$@"
