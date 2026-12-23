#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_inspections() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  rework_column() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`rework_column "$user_input"`
  passage='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $passage ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users ORDER BY $data; EXECUTE user_lookup;"
}

split_inspections "$@"
