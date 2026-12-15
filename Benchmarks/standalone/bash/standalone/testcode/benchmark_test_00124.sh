#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_categories() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

extend_categories "$@"
