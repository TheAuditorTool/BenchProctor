#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_seasons() {
  user_input="$QUERY_STRING"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  reset_code=$(printf '%08x%08x%08x%08x' "$SRANDOM" "$SRANDOM" "$SRANDOM" "$SRANDOM")
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

estimate_seasons "$@"
