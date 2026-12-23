#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_payments() {
  user_input="${PATH_INFO#/}"
  data=$(printf "%b" "${user_input//%/\\x}")
  topic='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $topic ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

hold_payments "$@"
