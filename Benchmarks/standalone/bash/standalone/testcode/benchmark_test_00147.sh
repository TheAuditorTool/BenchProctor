#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_suppliers() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

finalize_suppliers "$@"
