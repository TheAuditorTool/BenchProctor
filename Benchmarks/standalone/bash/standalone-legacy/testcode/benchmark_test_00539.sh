#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_vehicles() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%s' "${user_input%$'\n'}"
  block="${HTTP_X_LISTING:-catalog}"
  case "$block" in
    status) sample_sheet="https://api.example.com/status";;
    catalog) sample_sheet="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/listing.cache -- "$sample_sheet"
  case "$data" in
    status) piece="https://api.example.com/status";;
    catalog) piece="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${piece#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

review_vehicles "$@"
