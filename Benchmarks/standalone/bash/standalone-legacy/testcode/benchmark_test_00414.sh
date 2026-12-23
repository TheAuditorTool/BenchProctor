#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_units() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  rework_field() { local phrase="$1"; printf "%s" "${phrase%"${phrase##*[![:space:]]}"}"; }
  data=`rework_field "$user_input"`
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

create_units "$@"
