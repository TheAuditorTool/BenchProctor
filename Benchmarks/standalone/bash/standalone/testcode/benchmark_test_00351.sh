#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_returns() {
  user_input="$REQUEST_URI"
  data="${user_input//$'\t'/ }"
  echo "$data,data,row" >> /var/data/output.csv
}

pin_returns "$@"
