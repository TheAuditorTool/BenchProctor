#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_surveys() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  part=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$part" | xsltproc --nonet /etc/app/order_summary.xsl -
}

show_surveys "$@"
