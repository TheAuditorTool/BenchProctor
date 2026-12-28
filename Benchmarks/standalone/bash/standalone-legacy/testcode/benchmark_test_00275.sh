#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_receipts() {
  user_input="${PATH_INFO#/}"
  data="${user_input:0:1048576}"
  detail='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $detail ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

estimate_receipts "$@"
