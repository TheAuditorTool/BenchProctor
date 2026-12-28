#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_lots() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  card_field=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$card_field" | xsltproc --nonet /etc/app/order_summary.xsl -
}

rank_lots "$@"
