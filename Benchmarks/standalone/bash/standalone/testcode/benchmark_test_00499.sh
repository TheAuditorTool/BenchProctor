#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_tickets() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  reset_code=$(cat /proc/sys/kernel/random/uuid)
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

confirm_tickets "$@"
