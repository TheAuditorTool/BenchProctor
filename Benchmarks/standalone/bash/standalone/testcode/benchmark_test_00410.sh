#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_clinics() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

close_clinics "$@"
