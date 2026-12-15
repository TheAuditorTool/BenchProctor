#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_terms() {
  user_input="${HTTP_X_TAG%%, *}"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  cell="$data"
  case "$cell" in [=+@-]*|$'\t'*|$'\r'*) cell="'$cell";; esac
  cell=${cell//'"'/'""'}
  printf '"%s","data"\n' "$cell" >> /var/data/output.csv
}

publish_terms "$@"
