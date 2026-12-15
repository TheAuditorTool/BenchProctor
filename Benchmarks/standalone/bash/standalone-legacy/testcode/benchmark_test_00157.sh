#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_departments() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  case "$data" in
    status) target_url="https://api.example.com/status";;
    catalog) target_url="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${target_url#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

summarize_departments "$@"
