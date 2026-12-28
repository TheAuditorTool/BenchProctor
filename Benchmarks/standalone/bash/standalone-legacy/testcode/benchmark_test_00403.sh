#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_branches() {
  user_input="$HTTP_X_FORWARDED_HOST"
  combine_entry() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`combine_entry "$user_input"`
  tile='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $tile ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

prioritize_branches "$@"
