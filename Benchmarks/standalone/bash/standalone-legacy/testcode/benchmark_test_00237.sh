#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_carts() {
  user_input="$HTTP_USER_AGENT"
  sentence="${user_input}"
  prepare_column() { printf "%s" "$sentence" | sed 's/[[:space:]]*$//'; }
  data=`prepare_column`
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

activate_carts "$@"
