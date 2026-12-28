#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_workorders() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

archive_workorders "$@"
