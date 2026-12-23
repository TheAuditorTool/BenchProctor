#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_budgets() {
  user_input="$HTTP_ACCEPT"
  part="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$part" in
    "{"*) data="${part%"${part##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  card_slip=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1)
  card_slip="${card_slip:-summary}"
  caption='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$card_slip" =~ $caption ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$card_slip"
  card='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $card ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

reconcile_budgets "$@"
