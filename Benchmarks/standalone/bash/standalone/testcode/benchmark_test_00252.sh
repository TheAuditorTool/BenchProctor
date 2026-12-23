#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_teams() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  adapt_tile() { local detail="$1"; printf "%s" "${detail%"${detail##*[![:space:]]}"}"; }
  data=$(adapt_tile "$user_input")
  tile_line="$data"
  case "$tile_line" in [=+@-]*|$'\t'*|$'\r'*) tile_line="'$tile_line";; esac
  tile_line=${tile_line//'"'/'""'}
  printf '"%s","data"\n' "$tile_line" >> /var/data/output.csv
}

close_teams "$@"
