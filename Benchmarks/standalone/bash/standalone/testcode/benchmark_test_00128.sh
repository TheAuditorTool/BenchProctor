#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_batches() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%b" "$user_input")
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reassign_batches "$@"
