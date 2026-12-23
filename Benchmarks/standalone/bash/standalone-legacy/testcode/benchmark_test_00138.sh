#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_venues() {
  user_input="$HTTP_COOKIE"
  settle_batch() { local chunk="$1"; printf "%s" "${chunk%"${chunk##*[![:space:]]}"}"; }
  data=`settle_batch "$user_input"`
  reset_code=`head -c 16 /dev/urandom | xxd -p`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

review_venues "$@"
