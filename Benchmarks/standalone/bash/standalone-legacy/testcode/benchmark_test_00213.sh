#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_pledges() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:-default}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  awk -v name="$processed" 'BEGIN { system("getent group -- " name) }'
}

duplicate_pledges "$@"
