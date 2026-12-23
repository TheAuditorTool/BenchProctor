#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_orders() {
  user_input="$(cat /dev/stdin)"
  entry='^(.*)$'
  if [[ $user_input =~ $entry ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  fragment_tile=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$fragment_tile" | xsltproc --nonet /etc/app/order_summary.xsl -
}

show_orders "$@"
