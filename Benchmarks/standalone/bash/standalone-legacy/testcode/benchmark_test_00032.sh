#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_shipments() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

track_shipments "$@"
