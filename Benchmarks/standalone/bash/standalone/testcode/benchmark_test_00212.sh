#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_departments() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  data+="${user_input}"
  case "$data" in
    status) memo="https://api.example.com/status";;
    catalog) memo="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${memo#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

finalize_departments "$@"
