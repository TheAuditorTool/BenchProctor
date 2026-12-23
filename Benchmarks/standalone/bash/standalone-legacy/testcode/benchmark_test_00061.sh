#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_returns() {
  user_input="$APP_INPUT"
  data="${user_input:0:1048576}"
  field="$data"
  case "$field" in [=+@-]*|$'\t'*|$'\r'*) field="'$field";; esac
  field=${field//'"'/'""'}
  printf '"%s","data"\n' "$field" >> /var/data/output.csv
}

detail_returns "$@"
