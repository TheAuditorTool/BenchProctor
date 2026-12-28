#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_vendors() {
  user_input="${PATH_INFO#/}"
  data="${user_input:0:1048576}"
  _schema_re='^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

close_vendors "$@"
