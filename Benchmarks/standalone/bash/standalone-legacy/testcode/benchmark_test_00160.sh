#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_agreements() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

batch_agreements "$@"
