#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_loans() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

duplicate_loans "$@"
