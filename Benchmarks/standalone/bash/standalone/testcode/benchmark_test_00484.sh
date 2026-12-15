#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_contracts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=$(printf "%b" "${user_input//%/\\x}")
  coerced_float=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xsltproc --param user "'$coerced_float'" /etc/app/user_lookup.xsl /var/data/users.xml
}

price_contracts "$@"
