#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_events() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  page='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $page ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

archive_events "$@"
