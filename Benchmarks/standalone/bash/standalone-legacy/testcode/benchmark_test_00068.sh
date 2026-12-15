#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_pledges() {
  user_input="$HTTP_REFERER"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $parsed_id"
}

archive_pledges "$@"
