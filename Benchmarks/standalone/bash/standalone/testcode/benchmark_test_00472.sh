#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_prescriptions() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  reset_code=$(head -c 16 /dev/urandom | xxd -p)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

reserve_prescriptions "$@"
