#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_collections() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input//$'\t'/ }"
  panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $panel ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

approve_collections "$@"
