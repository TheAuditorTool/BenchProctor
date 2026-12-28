#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_tenants() {
  user_input="$1"
  printf -v data '%s' "${user_input%$'\n'}"
  remark='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $remark ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

unlock_tenants "$@"
