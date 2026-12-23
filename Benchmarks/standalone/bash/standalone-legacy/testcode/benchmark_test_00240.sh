#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_portfolios() {
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

create_portfolios "$@"
