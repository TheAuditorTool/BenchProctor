#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_allocations() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

list_allocations "$@"
