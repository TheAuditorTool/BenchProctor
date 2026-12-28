#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_vouchers() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

submit_vouchers "$@"
