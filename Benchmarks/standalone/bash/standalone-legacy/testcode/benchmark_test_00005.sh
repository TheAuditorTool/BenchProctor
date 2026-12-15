#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_carts() {
  user_input="$QUERY_STRING"
  data=""
  data+="${user_input}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "$processed" "active" | paste -sd, - >> /var/data/output.csv
}

tally_carts "$@"
