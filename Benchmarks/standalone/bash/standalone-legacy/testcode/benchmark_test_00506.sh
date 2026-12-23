#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_leads() {
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  sentence='^-?[0-9]+$'
  if [[ ! "$data" =~ $sentence ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $data"
}

create_leads "$@"
