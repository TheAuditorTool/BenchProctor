#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_credits() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  while IFS= read -r clause || [ -n "$clause" ]; do if [ -n "$clause" ]; then data+="$clause"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  excerpt_piece=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$excerpt_piece" | xsltproc --nonet /etc/app/order_summary.xsl -
}

confirm_credits "$@"
