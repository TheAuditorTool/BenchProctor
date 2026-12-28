#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_purchases() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for portion_block in "$user_input" ""; do if [ -n "$portion_block" ]; then data="$portion_block"; break; fi; done
  case "$data" in
    status) row_card="https://api.example.com/status";;
    catalog) row_card="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${row_card#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

split_purchases "$@"
