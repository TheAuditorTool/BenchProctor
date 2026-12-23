#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_facilities() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  record=$(printf '%s' "$user_input" | xmllint --nonet --dropdtd -)
  printf '%s' "$record" | xsltproc --nonet /etc/app/order_summary.xsl -
}

transfer_facilities "$@"
