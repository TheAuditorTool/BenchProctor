#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_warranties() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:0:1048576}"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

confirm_warranties "$@"
