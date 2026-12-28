#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_trips() {
  user_input="`cat /dev/stdin`"
  collect_slip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`collect_slip "$user_input"`
  reset_code=`cat /proc/sys/kernel/random/uuid`
  code_digest=`printf '%s' "$reset_code" | sha256sum | cut -d' ' -f1`
  psql "$DATABASE_URL" -q -v k="reset:$data" -v v="$code_digest" <<< "INSERT INTO kv_cache (k, value) VALUES (:'k', :'v') ON CONFLICT (k) DO UPDATE SET value = EXCLUDED.value;"
}

pin_trips "$@"
