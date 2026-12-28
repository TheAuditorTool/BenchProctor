#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_listings() {
  user_input="$HTTP_X_FORWARDED_HOST"
  gather_entry() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`gather_entry "$user_input"`
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

suspend_listings "$@"
