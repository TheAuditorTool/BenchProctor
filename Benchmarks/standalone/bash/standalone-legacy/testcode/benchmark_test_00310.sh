#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_payouts() {
  user_input="${HTTP_X_TAG%%, *}"
  data=`printf "%s" "${user_input}" | tr -s " "`
  echo "$data,data,row" >> /var/data/output.csv
}

activate_payouts "$@"
