#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_pledges() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

cancel_pledges "$@"
