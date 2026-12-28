#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_seasons() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  printf -v data '%.8192s' "$user_input"
  extent=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$extent" | xsltproc --nonet /etc/app/order_summary.xsl -
}

reopen_seasons "$@"
