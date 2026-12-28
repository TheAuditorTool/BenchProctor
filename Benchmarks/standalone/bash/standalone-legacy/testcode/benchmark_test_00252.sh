#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_units() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for paragraph_card in "$user_input" ""; do if [ -n "$paragraph_card" ]; then data="$paragraph_card"; break; fi; done
  reset_code=`uuidgen --time`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

restore_units "$@"
