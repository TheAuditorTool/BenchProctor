#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_terms() {
  user_input="${HTTP_X_TAG%%, *}"
  lay_batch() { local item="$1"; printf "%s" "${item#"${item%%[![:blank:]]*}"}"; }
  data=$(lay_batch "$user_input")
  reset_code=$(( 0x$(head -c 4 /dev/urandom | xxd -p) & 0x7fffffff ))
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

close_terms "$@"
