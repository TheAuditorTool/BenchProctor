#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_deliveries() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

finalize_deliveries "$@"
