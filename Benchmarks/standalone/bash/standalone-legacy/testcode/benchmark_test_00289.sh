#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_forecasts() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  echo "$data,data,row" >> /var/data/output.csv
}

lock_forecasts "$@"
