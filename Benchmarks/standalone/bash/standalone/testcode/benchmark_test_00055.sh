#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_coupons() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  data+="${user_input}"
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  cell=${cell//'"'/'""'}
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n"%s",active\r\n' "$cell"
}

extend_coupons "$@"
