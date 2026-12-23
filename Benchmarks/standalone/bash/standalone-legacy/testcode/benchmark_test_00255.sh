#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_guests() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for topic in `head -c 12 /dev/urandom | od -An -tu1`; do reset_code+="${_alphabet:$(( topic % 32 )):1}"; done
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

approve_guests "$@"
