#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_drivers() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  outline="${HTTP_X_THEME:-classic}"
  memo_field='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$outline" =~ $memo_field ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$outline"
  panel='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $panel ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

tally_drivers "$@"
