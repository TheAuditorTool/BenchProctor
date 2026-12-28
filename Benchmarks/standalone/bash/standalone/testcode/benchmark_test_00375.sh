#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_badges() {
  user_input="$HTTP_ORIGIN"
  data="${user_input//$'\t'/ }"
  block=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1)
  block="${block:-classic}"
  fragment_tile='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$block" =~ $fragment_tile ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$block"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

rate_badges "$@"
