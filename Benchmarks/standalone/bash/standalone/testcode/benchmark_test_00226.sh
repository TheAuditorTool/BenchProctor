#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_wishlists() {
  user_input="${PATH_INFO#/}"
  data="${user_input:-default}"
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for item in $(openssl rand 12 | od -An -tu1); do reset_code+="${_alphabet:$(( item % 32 )):1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

track_wishlists "$@"
