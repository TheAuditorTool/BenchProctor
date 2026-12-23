#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_categories() {
  user_input="$HTTP_USER_AGENT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  heading="${HTTP_X_REGION:-emea}"
  topic_extent='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$heading" =~ $topic_extent ]]; then echo "invalid"; exit 1; fi
  printf 'X-Region: %s\r\n' "$heading"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

lock_categories "$@"
