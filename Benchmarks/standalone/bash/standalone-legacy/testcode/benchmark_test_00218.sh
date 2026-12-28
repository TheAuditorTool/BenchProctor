#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_pickups() {
  user_input="$HTTP_USER_AGENT"
  section="${user_input}"
  prepare_tile() { printf "%s" "$section" | sed 's/[[:space:]]*$//'; }
  data=`prepare_tile`
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

notify_pickups "$@"
