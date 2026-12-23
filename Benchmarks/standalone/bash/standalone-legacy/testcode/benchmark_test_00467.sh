#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_receipts() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for note in "$user_input" ""; do if [ -n "$note" ]; then data="$note"; break; fi; done
  memo_item=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$memo_item" | xsltproc --nonet /etc/app/order_summary.xsl -
}

approve_receipts "$@"
