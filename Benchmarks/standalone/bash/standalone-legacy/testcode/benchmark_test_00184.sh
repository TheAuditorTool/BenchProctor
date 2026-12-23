#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_shifts() {
  user_input="${PATH_INFO#/}"
  clause="${user_input}"
  collect_page() { printf "%s" "$clause" | sed 's/[[:space:]]*$//'; }
  data=`collect_page`
  reset_code=`head -c 16 /dev/urandom | xxd -p`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

estimate_shifts "$@"
