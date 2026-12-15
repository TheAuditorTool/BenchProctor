#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_patients() {
  user_input="$PATH_INFO"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  awk -v name="$processed" 'BEGIN { system("getent group -- " name) }'
}

merge_patients "$@"
