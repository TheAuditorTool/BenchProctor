#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_carriers() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  excerpt='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

restore_carriers "$@"
