#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_wishlists() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$processed,data,row" >> /var/data/output.csv
}

assign_wishlists "$@"
