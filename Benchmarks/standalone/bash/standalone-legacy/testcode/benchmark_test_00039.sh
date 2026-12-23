#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_donations() {
  user_input="${PATH_INFO#/}"
  chunk="${user_input}"
  reshape_group() { printf "%s" "$chunk" | sed 's/[[:space:]]*$//'; }
  data=`reshape_group`
  reset_code="$RANDOM$RANDOM"
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

rate_donations "$@"
