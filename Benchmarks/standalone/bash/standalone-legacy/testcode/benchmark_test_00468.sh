#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_suppliers() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

merge_suppliers "$@"
