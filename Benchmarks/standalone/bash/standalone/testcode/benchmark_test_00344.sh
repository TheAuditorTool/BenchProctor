#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_subscriptions() {
  user_input="$HTTP_ORIGIN"
  data="${user_input//$'\t'/ }"
  card=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1)
  card="${card:-classic}"
  extent_item='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$card" =~ $extent_item ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$card"
  element='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $element ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

archive_subscriptions "$@"
