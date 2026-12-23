#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_visits() {
  user_input="$(cat /dev/stdin)"
  panel="${user_input}"
  adapt_piece() { printf "%s" "$panel" | sed 's/[[:space:]]*$//'; }
  data=$(adapt_piece)
  panel_field=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$panel_field" | xsltproc --nonet /etc/app/order_summary.xsl -
}

create_visits "$@"
