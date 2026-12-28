#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_stores() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  part="${user_input}"
  convert_stack() { printf "%s" "$part" | sed 's/[[:space:]]*$//'; }
  data=$(convert_stack)
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reserve_stores "$@"
