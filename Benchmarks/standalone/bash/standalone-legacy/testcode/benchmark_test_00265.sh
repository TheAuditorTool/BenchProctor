#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_drivers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

restore_drivers "$@"
