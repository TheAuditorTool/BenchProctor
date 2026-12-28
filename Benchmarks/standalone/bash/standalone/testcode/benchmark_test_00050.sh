#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_quotes() {
  user_input="$HTTP_USER_AGENT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  extent='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $extent ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

track_quotes "$@"
