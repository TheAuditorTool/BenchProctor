#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_proposals() {
  user_input="`cat /dev/stdin`"
  data=""
  for segment in "$user_input" ""; do if [ -n "$segment" ]; then data="$segment"; break; fi; done
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

update_proposals "$@"
