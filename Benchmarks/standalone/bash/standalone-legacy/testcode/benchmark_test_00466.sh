#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_quotes() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if passage=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$passage"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

estimate_quotes "$@"
