#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_periods() {
  user_input="`cat /dev/stdin`"
  present_column() { local card="$1"; printf "%s" "${card%"${card##*[![:space:]]}"}"; }
  data=`present_column "$user_input"`
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

transfer_periods "$@"
