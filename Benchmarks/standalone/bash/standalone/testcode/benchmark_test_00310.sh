#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_products() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

approve_products "$@"
