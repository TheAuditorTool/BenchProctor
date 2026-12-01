#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00055() {
  user_input="`cat /dev/stdin`"
  _first_line() { IFS= read -r _line; printf '%s' "$_line"; }
  data=`printf "%s\n" "${user_input}" | _first_line`
  printf '%s' "$data" | xmllint --nonet --dropdtd - | xsltproc --nonet /etc/app/order_summary.xsl -
}

benchmark_test_00055 "$@"
