#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_invoices() {
  user_input="`cat /dev/stdin`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

update_invoices "$@"
