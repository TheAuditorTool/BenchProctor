#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_guests() {
  user_input="$HTTP_REFERER"
  if panel=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$panel"
  else
    data="${user_input}"
  fi
  paragraph_tile='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $paragraph_tile ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

assign_guests "$@"
