#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_contracts() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  caption=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  caption="${caption:-en_US}"
  summary_card='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$caption" =~ $summary_card ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$caption"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

reopen_contracts "$@"
