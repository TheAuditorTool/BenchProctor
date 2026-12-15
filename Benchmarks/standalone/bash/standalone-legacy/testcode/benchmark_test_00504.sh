#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_bids() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  data+="${user_input}"
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

approve_bids "$@"
