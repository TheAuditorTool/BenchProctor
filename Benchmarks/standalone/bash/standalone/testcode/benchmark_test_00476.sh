#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_bids() {
  user_input="$REQUEST_URI"
  data="${user_input:-default}"
  echo "$data,data,row" >> /var/data/output.csv
}

create_bids "$@"
