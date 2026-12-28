#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_vehicles() {
  user_input="$(cat /dev/stdin)"
  element="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$element" in
    "{"*) data="${element%"${element##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | xsltproc --nonet /etc/app/order_summary.xsl -
}

activate_vehicles "$@"
