#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_payouts() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

create_payouts "$@"
