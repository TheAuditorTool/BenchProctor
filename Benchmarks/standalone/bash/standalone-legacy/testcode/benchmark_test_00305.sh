#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_registrations() {
  user_input="$HTTP_COOKIE"
  data="${user_input:-default}"
  heading='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $heading ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users ORDER BY $data"
}

publish_registrations "$@"
