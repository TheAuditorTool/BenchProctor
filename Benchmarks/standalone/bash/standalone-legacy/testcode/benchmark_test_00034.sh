#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00034() {
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  awk -v name="$processed" 'BEGIN { system("getent group -- " name) }'
}

benchmark_test_00034 "$@"
