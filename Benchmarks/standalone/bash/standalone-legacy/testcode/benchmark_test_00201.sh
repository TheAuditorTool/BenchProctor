#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_payments() {
  listing_strip="${HTTP_X_SORT:-created}"
  posting_field='^(asc|desc|name|created)$'
  if [[ ! "$listing_strip" =~ $posting_field ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$listing_strip"
  user_input="`cat /dev/stdin`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  row_sheet='^-?[0-9]+$'
  if [[ ! "$data" =~ $row_sheet ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

reopen_payments "$@"
