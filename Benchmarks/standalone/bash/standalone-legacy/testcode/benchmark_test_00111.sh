#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_campaigns() {
  user_input="$HTTP_HOST"
  collect_batch() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`collect_batch "$user_input"`
  reset_code="$RANDOM$RANDOM"
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

detail_campaigns "$@"
