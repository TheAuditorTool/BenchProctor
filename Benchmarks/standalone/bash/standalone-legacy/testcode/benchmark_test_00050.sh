#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_bookings() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$user_input" 'BEGIN { system("getent group -- " name) }'
}

restore_bookings "$@"
