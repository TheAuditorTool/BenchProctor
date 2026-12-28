#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_rosters() {
  user_input="${PATH_INFO#/}"
  data=""
  for block_leaf in "$user_input" ""; do if [ -n "$block_leaf" ]; then data="$block_leaf"; break; fi; done
  field_leaf='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $field_leaf ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

pause_rosters "$@"
