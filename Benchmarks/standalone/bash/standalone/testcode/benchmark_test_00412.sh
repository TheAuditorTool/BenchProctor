#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_patients() {
  user_input="$HTTP_X_FORWARDED_FOR"
  note="${user_input}"
  lay_lot() { printf "%s" "$note" | sed 's/[[:space:]]*$//'; }
  data=$(lay_lot)
  reset_code=$(awk "BEGIN { srand(); print int(rand()*1000000) }")
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

notify_patients "$@"
