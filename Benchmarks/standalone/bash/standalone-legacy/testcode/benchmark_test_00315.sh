#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_purchases() {
  user_input="`cat /var/app/data/input.txt`"
  column="${user_input}"
  combine_page() { printf "%s" "$column" | sed 's/[[:space:]]*$//'; }
  data=`combine_page`
  row_sheet=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *offset=//p' | head -n 1`
  row_sheet="${row_sheet:-0}"
  heading='^-?[0-9]+$'
  if [[ ! "$row_sheet" =~ $heading ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$row_sheet" >> /var/app/data/offset_usage.log
  sheet='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

unlock_purchases "$@"
