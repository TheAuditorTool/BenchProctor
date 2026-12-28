#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_suppliers() {
  user_input="$HTTP_USER_AGENT"
  portion='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$user_input" =~ $portion ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = '$user_input'"
}

review_suppliers "$@"
