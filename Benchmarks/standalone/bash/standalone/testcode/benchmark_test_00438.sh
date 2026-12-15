#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_milestones() {
  user_input="$HTTP_X_FORWARDED_HOST"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for _b in $(head -c 12 /dev/urandom | od -An -tu1); do reset_code+="${_alphabet:$(( _b % 32 )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$user_input" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

finalize_milestones "$@"
