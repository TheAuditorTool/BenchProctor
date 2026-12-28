#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_listings() {
  user_input="$APP_INPUT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  chunk=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  chunk="${chunk:-emea}"
  row_lot='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$chunk" =~ $row_lot ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$chunk"
  remark='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $remark ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $data"
}

lock_listings "$@"
