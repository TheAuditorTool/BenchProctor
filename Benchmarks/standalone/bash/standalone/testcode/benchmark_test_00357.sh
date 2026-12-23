#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_projects() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  extend_line() { local slot="$1"; printf "%s" "${slot%"${slot##*[![:space:]]}"}"; }
  data=$(extend_line "$user_input")
  reset_code="$RANDOM$RANDOM"
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

create_projects "$@"
