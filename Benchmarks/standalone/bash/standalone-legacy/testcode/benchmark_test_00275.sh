#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_trainings() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  segment='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $segment ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

settle_trainings "$@"
