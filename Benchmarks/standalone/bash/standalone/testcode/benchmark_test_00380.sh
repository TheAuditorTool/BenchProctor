#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_proposals() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  heading=$$
  (( heading = (heading * 1103515245 + 12345) % 2147483648 ))
  reset_code=$heading
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

detail_proposals "$@"
