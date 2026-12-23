#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_rewards() {
  user_input="$QUERY_STRING"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

reschedule_rewards "$@"
