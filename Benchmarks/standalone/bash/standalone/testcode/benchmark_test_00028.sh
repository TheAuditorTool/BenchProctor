#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_departments() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

pause_departments "$@"
