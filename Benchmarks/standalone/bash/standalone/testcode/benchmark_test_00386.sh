#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_pledges() {
  user_input="$APP_INPUT"
  if part=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$part"
  else
    data="${user_input}"
  fi
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

assign_pledges "$@"
