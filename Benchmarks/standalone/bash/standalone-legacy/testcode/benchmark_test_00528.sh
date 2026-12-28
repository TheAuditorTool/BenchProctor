#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_surveys() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%s' "${user_input%$'\n'}"
  case "$data" in
    status) slot="https://api.example.com/status";;
    catalog) slot="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${slot#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

close_surveys "$@"
