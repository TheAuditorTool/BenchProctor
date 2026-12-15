#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_benefits() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

archive_benefits "$@"
