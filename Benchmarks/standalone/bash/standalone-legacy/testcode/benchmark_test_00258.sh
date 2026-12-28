#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_benefits() {
  summary="${HTTP_X_REGION:-emea}"
  sentence_sheet='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$summary" =~ $sentence_sheet ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$summary"
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input:-default}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

approve_benefits "$@"
