#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_leads() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

finalize_leads "$@"
