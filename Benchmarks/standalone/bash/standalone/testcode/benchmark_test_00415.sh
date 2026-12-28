#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_patients() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

submit_patients "$@"
