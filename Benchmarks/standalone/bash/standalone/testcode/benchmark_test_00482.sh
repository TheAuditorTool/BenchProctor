#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_invoices() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

review_invoices "$@"
