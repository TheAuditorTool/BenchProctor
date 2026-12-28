#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_rewards() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  sheet='^(.*)$'
  if [[ $user_input =~ $sheet ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _alphabet=ABCDEFGHJKLMNPQRSTUVWXYZ23456789
  reset_code=""
  for fragment_page in $(shuf -r -n 12 -i 0-$(( ${#_alphabet} - 1 ))); do reset_code+="${_alphabet:$fragment_page:1}"; done
  code_digest=$(printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1)
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

notify_rewards "$@"
