#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_assets() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  quote=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1)
  quote="${quote:-created}"
  title_card='^(asc|desc|name|created)$'
  if [[ ! "$quote" =~ $title_card ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$quote"
  xmlstarlet sel -t -v "//user[name='$user_input']/email" /var/data/users.xml
}

reconcile_assets "$@"
