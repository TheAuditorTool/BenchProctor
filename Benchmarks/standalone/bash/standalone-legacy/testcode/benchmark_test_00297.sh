#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_warehouses() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for record in "$user_input" ""; do if [ -n "$record" ]; then data="$record"; break; fi; done
  reset_code=`uuidgen --random`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reserve_warehouses "$@"
