#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_articles() {
  user_input="$(cat /var/app/data/input.txt)"
  fragment='^-?[0-9]+$'
  if [[ ! "$user_input" =~ $fragment ]]; then echo "invalid"; exit 1; fi
  mysql -e "SELECT * FROM users WHERE id = $user_input"
}

duplicate_articles "$@"
