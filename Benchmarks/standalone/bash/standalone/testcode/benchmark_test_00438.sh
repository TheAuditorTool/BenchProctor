#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_discounts() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

assign_discounts "$@"
