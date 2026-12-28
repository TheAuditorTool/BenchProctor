#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_surveys() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data="${user_input:-default}"
  note='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $note ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

activate_surveys "$@"
