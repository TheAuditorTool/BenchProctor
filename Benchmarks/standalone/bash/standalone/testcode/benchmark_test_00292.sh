#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_rewards() {
  user_input="$QUERY_STRING"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  case "$data" in
    status) target_url="https://api.example.com/status";;
    catalog) target_url="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${target_url#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

approve_rewards "$@"
