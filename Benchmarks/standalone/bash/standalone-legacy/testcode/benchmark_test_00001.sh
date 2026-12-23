#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_invoices() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if passage=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$passage"
  else
    data="${user_input}"
  fi
  sheet_item=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$sheet_item" | xsltproc --nonet /etc/app/order_summary.xsl -
}

unlock_invoices "$@"
