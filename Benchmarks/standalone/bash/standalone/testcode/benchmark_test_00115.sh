#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_timesheets() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

estimate_timesheets "$@"
