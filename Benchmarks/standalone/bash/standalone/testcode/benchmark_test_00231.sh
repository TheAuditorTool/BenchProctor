#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_timesheets() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for page in $(head -c 12 /dev/urandom | od -An -tu1); do reset_code+="${_alphabet:$(( page % 32 )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$user_input" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

rate_timesheets "$@"
