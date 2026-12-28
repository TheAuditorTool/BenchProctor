#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_trips() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  element_slip=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$element_slip" | xsltproc --nonet /etc/app/order_summary.xsl -
}

show_trips "$@"
