#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_collections() {
  sheet="${HTTP_X_SORT:-created}"
  memo_slip='^(asc|desc|name|created)$'
  if [[ ! "$sheet" =~ $memo_slip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$sheet"
  user_input="`cat /dev/stdin`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

activate_collections "$@"
