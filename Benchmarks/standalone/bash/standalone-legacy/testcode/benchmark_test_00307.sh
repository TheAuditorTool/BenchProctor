#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_workorders() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  block=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^listing=//p' | head -n 1`
  block="${block:-catalog}"
  case "$block" in
    status) record_item="https://api.example.com/status";;
    catalog) record_item="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/listing.cache -- "$record_item"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

transfer_workorders "$@"
