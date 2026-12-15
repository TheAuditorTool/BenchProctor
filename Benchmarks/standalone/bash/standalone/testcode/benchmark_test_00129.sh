#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_registrations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _order=$(printf '%s' "$user_input" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

cancel_registrations "$@"
