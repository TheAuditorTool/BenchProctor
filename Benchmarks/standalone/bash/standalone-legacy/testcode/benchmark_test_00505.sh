#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_events() {
  user_input="$APP_INPUT"
  combine_item() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`combine_item "$user_input"`
  passage='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $passage ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

merge_events "$@"
