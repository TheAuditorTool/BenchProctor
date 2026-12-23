#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_refunds() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  for note in "$user_input" ""; do if [ -n "$note" ]; then data="$note"; break; fi; done
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

restore_refunds "$@"
