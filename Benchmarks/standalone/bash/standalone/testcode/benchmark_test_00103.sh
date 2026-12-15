#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_fleets() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%s' "${user_input%$'\n'}"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

hold_fleets "$@"
