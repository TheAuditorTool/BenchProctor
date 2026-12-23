#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_receipts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  sentence='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $sentence ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

close_receipts "$@"
