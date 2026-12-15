#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_channels() {
  user_input="$HTTP_ACCEPT"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  cell=${cell//'"'/'""'}
  printf '"%s"\n' "$cell" "active" | paste -sd, - >> /var/data/output.csv
}

tally_channels "$@"
