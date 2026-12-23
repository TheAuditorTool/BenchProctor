#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_seasons() {
  user_input="$HTTP_COOKIE"
  resolve_sheet() { local snapshot="$1"; printf "%s" "${snapshot%"${snapshot##*[![:space:]]}"}"; }
  data=`resolve_sheet "$user_input"`
  reset_code="$RANDOM$RANDOM"
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

activate_seasons "$@"
