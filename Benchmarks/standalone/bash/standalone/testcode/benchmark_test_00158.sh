#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_drivers() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

rank_drivers "$@"
