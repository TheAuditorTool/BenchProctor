#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_vehicles() {
  user_input="$(cat /dev/stdin)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

suspend_vehicles "$@"
