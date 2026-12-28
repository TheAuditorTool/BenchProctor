#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_allocations() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%.8192s' "$user_input"
  case "$data" in
    status) detail="https://api.example.com/status";;
    catalog) detail="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${detail#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

pause_allocations "$@"
