#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_deliveries() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\t'/ }"
  heading='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $heading ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

resume_deliveries "$@"
