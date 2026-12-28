#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_invoices() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  segment_record=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$segment_record" | xsltproc --nonet /etc/app/order_summary.xsl -
}

lock_invoices "$@"
