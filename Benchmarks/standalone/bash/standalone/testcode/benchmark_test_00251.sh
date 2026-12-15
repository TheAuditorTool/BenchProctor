#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_contracts() {
  user_input="$PATH_INFO"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  timeout 10 sh -c "getent passwd -- $processed"
}

activate_contracts "$@"
