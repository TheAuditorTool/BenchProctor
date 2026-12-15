#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_quotes() {
  user_input="`cat /dev/stdin`"
  data="${user_input:0:1048576}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf 'user action: %s\n' "$processed" | tee -a /var/app/data/audit.log > /dev/null
}

pause_quotes "$@"
