#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_balances() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  compose_line() { local strip="$1"; printf "%s" "${strip#"${strip%%[![:blank:]]*}"}"; }
  data=$(compose_line "$user_input")
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

show_balances "$@"
