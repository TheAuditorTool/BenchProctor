#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_rosters() {
  passage=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  passage="${passage:-created}"
  heading_row='^(asc|desc|name|created)$'
  if [[ ! "$passage" =~ $heading_row ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$passage"
  user_input="`cat /dev/stdin`"
  data=""
  data+="${user_input}"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

finalize_rosters "$@"
