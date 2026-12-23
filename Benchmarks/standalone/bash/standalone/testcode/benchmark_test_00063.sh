#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_deposits() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

activate_deposits "$@"
