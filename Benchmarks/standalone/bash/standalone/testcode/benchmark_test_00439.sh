#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_subscriptions() {
  user_input="$(cat /dev/stdin)"
  data="${user_input//$'\t'/ }"
  reset_code="$RANDOM$RANDOM"
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

resume_subscriptions "$@"
