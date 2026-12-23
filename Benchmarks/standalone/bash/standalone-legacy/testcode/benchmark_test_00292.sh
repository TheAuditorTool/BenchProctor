#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_tours() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  case "$data" in
    status) element="https://api.example.com/status";;
    catalog) element="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${element#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

reschedule_tours "$@"
