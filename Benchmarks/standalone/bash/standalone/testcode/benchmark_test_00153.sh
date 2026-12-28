#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_forecasts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  element="${user_input}"
  derive_entry() { printf "%s" "$element" | sed 's/[[:space:]]*$//'; }
  data=$(derive_entry)
  slot_piece=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$slot_piece" | xsltproc --nonet /etc/app/order_summary.xsl -
}

rate_forecasts "$@"
