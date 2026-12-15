#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_addresses() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  data+="${user_input}"
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  cell=${cell//'"'/'""'}
  printf '"%s","data"\n' "$cell" >> /var/data/output.csv
}

finalize_addresses "$@"
