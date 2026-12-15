#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_rentals() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

prioritize_rentals "$@"
