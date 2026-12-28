#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_carts() {
  user_input="`cat /dev/stdin`"
  regroup_batch() { local card="$1"; printf "%s" "${card%"${card##*[![:space:]]}"}"; }
  data=`regroup_batch "$user_input"`
  piece_extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $piece_extent ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

create_carts "$@"
