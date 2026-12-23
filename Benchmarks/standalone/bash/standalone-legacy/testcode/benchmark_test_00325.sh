#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_positions() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  clause=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$clause" | xsltproc --nonet /etc/app/order_summary.xsl -
}

batch_positions "$@"
