#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_portfolios() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

activate_portfolios "$@"
