#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_events() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

confirm_events "$@"
