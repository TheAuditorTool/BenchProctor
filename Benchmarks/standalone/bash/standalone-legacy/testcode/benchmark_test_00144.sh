#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_contacts() {
  user_input="`cat /var/app/data/input.txt`"
  phrase="${user_input}"
  present_item() { printf "%s" "$phrase" | sed 's/[[:space:]]*$//'; }
  data=`present_item`
  summary_item=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *offset=//p' | head -n 1`
  summary_item="${summary_item:-0}"
  passage='^-?[0-9]+$'
  if [[ ! "$summary_item" =~ $passage ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$summary_item" >> /var/app/data/offset_usage.log
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

list_contacts "$@"
