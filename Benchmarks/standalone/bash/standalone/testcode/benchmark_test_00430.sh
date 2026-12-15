#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_teams() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:-default}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  mysql -e "SELECT * FROM users ORDER BY $processed"
}

duplicate_teams "$@"
