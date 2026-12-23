#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_devices() {
  user_input="$HTTP_USER_AGENT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  passage='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $passage ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

archive_devices "$@"
