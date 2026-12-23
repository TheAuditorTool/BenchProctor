#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_programs() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  tidy_line() { local heading="$1"; printf "%s" "${heading%"${heading##*[![:space:]]}"}"; }
  data=$(tidy_line "$user_input")
  reset_code=$(printf '%08x%08x%08x%08x' "$SRANDOM" "$SRANDOM" "$SRANDOM" "$SRANDOM")
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

hold_programs "$@"
