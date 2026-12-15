#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_prescriptions() {
  user_input="$HTTP_ACCEPT"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  mysql -e "SELECT * FROM users ORDER BY $processed"
}

transfer_prescriptions "$@"
