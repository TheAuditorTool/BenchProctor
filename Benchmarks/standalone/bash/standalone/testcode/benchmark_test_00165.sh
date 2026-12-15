#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_venues() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

duplicate_venues "$@"
