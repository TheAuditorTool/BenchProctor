#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_rewards() {
  clause=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  clause="${clause:-created}"
  remark_card='^(asc|desc|name|created)$'
  if [[ ! "$clause" =~ $remark_card ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$clause"
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

schedule_rewards "$@"
