#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_proposals() {
  user_input="$HTTP_ORIGIN"
  topic="${user_input}"
  rework_item() { printf "%s" "$topic" | sed 's/[[:space:]]*$//'; }
  data=`rework_item`
  paragraph_piece='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $paragraph_piece ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

lock_proposals "$@"
