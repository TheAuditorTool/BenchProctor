#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_credits() {
  user_input="`cat /dev/stdin`"
  data=""
  for extent in "$user_input" ""; do if [ -n "$extent" ]; then data="$extent"; break; fi; done
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reopen_credits "$@"
