#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_projects() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input//$'\t'/ }"
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  cell=${cell//'"'/'""'}
  printf '"%s"\n' "$cell" "active" | paste -sd, - >> /var/data/output.csv
}

lock_projects "$@"
