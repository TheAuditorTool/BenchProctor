#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_benefits() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  quote=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  quote="${quote:-en_US}"
  topic_line='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$quote" =~ $topic_line ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$quote"
  echo "$data,data,row" >> /var/data/output.csv
}

estimate_benefits "$@"
