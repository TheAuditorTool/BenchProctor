#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_customers() {
  user_input="$APP_INPUT"
  arrange_unit() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(arrange_unit "$user_input")
  slot='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $slot ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  mysql -e "SELECT * FROM users ORDER BY $data"
}

merge_customers "$@"
