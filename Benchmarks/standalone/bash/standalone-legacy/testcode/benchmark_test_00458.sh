#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_categories() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reopen_categories "$@"
