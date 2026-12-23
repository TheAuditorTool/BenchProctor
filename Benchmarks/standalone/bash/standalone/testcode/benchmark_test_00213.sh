#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_milestones() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  slot=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf 'user action: %s\n' "$slot" | tee -a /var/app/data/audit.log > /dev/null
}

approve_milestones "$@"
