#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00113() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | xmllint --nonet --dropdtd - | xsltproc --nonet /etc/app/order_summary.xsl -
}

benchmark_test_00113 "$@"
