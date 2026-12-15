#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_campaigns() {
  user_input="$REQUEST_URI"
  data=""
  data+="${user_input}"
  echo "$data,data,row" >> /var/data/output.csv
}

extend_campaigns "$@"
