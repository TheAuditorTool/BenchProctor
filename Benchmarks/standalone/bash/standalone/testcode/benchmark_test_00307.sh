#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_events() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  piece="${user_input}"
  unfold_sheet() { printf "%s" "$piece" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_sheet)
  heading_piece=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$heading_piece" | xmlstarlet sel -t -v '//name' -
}

detail_events "$@"
