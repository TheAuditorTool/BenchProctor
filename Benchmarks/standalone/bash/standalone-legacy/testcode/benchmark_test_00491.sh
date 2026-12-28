#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_leases() {
  paragraph="${HTTP_X_REGION:-emea}"
  draft_page='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$paragraph" =~ $draft_page ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$paragraph"
  user_input="`cat /dev/stdin`"
  if chunk=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$chunk"
  else
    data="${user_input}"
  fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

estimate_leases "$@"
