#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_deliveries() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

show_deliveries "$@"
