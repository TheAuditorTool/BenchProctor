#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_budgets() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  case "$data" in
    status) row="https://api.example.com/status";;
    catalog) row="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${row#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

batch_budgets "$@"
