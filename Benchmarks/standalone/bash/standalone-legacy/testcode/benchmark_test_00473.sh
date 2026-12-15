#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_estimates() {
  user_input="$HTTP_X_FORWARDED_FOR"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

show_estimates "$@"
