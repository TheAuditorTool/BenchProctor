#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_drivers() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  awk -v name="$processed" 'BEGIN { system("getent group -- " name) }'
}

reschedule_drivers "$@"
