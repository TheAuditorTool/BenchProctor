#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_warehouses() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if portion=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$portion"
  else
    data="${user_input}"
  fi
  strip_field=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$strip_field" | xsltproc --nonet /etc/app/order_summary.xsl -
}

suspend_warehouses "$@"
