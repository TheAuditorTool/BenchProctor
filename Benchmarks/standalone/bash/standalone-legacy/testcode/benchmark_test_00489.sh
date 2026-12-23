#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_segments() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  cell=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$cell" | xsltproc --nonet /etc/app/order_summary.xsl -
}

review_segments "$@"
