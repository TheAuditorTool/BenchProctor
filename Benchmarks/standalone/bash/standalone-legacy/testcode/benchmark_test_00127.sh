#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_donations() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  phrase="${user_input}"
  rework_item() { printf "%s" "$phrase" | sed 's/[[:space:]]*$//'; }
  data=`rework_item`
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

reopen_donations "$@"
