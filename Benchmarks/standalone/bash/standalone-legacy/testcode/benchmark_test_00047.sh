#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_budgets() {
  user_input="$PATH_INFO"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

price_budgets "$@"
