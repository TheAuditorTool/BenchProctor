#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_benefits() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

unlock_benefits "$@"
