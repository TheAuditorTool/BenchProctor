#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_credits() {
  user_input="$APP_INPUT"
  data="${user_input:0:1048576}"
  echo "$data,data,row" >> /var/data/output.csv
}

show_credits "$@"
