#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_branches() {
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  part=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1`
  part="${part:-classic}"
  panel_lot='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$part" =~ $panel_lot ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$part" >> /var/app/data/theme_usage.log
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

cancel_branches "$@"
