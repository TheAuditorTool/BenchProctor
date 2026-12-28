#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_orders() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if text=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$text"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

submit_orders "$@"
