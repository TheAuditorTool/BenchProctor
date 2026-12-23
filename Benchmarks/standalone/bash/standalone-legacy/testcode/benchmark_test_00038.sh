#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_tickets() {
  user_input="$HTTP_COOKIE"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

assign_tickets "$@"
