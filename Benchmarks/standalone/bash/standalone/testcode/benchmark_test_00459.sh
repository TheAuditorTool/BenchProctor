#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_channels() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reopen_channels "$@"
