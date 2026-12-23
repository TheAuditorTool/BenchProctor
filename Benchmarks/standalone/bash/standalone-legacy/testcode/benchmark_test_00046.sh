#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_itineraries() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  subject=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$subject" | xsltproc --nonet /etc/app/order_summary.xsl -
}

track_itineraries "$@"
