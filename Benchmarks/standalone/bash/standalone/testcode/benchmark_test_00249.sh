#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_rentals() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  case "$data" in
    status) notice="https://api.example.com/status";;
    catalog) notice="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${notice#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

review_rentals "$@"
