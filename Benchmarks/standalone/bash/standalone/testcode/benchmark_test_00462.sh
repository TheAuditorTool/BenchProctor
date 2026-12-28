#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_tenants() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  echo "$data,data,row" >> /var/data/output.csv
}

track_tenants "$@"
