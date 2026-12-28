#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_fulfillments() {
  user_input="`cat /dev/stdin`"
  sample='^(.*)$'
  if [[ $user_input =~ $sample ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  cell_slip=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$cell_slip" | xsltproc --nonet /etc/app/order_summary.xsl -
}

unlock_fulfillments "$@"
