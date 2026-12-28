#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_rentals() {
  user_input="$(cat /dev/stdin)"
  cell_field="${user_input}"
  recast_panel() { printf "%s" "$cell_field" | sed 's/[[:space:]]*$//'; }
  data=$(recast_panel)
  subject_row=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$subject_row" | xmlstarlet sel -t -v '//name' -
}

summarize_rentals "$@"
