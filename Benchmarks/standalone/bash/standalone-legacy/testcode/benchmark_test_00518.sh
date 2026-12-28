#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_pledges() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  subject_tile=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$subject_tile" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reserve_pledges "$@"
