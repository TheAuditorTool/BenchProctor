#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_reservations() {
  user_input="`cat /dev/stdin`"
  extent='^(.*)$'
  if [[ $user_input =~ $extent ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

pause_reservations "$@"
