#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_inspections() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

close_inspections "$@"
