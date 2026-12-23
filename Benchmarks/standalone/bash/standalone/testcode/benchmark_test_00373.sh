#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_coupons() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%s' "${user_input%$'\n'}"
  notice="${HTTP_X_MONITOR:-status}"
  case "$notice" in
    status) clause_lot="https://api.example.com/status";;
    catalog) clause_lot="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/monitor.cache -- "$clause_lot"
  case "$data" in
    status) card="https://api.example.com/status";;
    catalog) card="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 10 -- "$card"
}

list_coupons "$@"
