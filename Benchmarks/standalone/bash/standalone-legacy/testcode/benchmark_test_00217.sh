#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_bookings() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  snapshot='^(.*)$'
  if [[ $user_input =~ $snapshot ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  reset_code=`openssl rand -hex 16`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

notify_bookings "$@"
