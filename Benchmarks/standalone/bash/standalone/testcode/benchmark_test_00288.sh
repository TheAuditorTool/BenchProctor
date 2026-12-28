#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_assets() {
  user_input="$HTTP_X_FORWARDED_FOR"
  convert_record() { local page="$1"; printf "%s" "${page#"${page%%[![:blank:]]*}"}"; }
  data=$(convert_record "$user_input")
  reset_code=$(awk "BEGIN { srand(); print int(rand()*1000000) }")
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

update_assets "$@"
