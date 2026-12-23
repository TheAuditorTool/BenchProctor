#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_shipments() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for record in $(openssl rand 12 | od -An -tu1); do reset_code+="${_alphabet:$(( record % 32 )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

duplicate_shipments "$@"
