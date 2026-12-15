#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_bookings() {
  user_input="$HTTP_REFERER"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  case "$data" in
    status) target_url="https://api.example.com/status";;
    catalog) target_url="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${target_url#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

lock_bookings "$@"
