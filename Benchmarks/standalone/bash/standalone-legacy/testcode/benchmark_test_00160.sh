#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_parcels() {
  piece="${HTTP_X_MONITOR:-status}"
  case "$piece" in
    status) title_page="https://api.example.com/status";;
    catalog) title_page="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/monitor.cache -- "$title_page"
  user_input="`cat /dev/stdin`"
  data=""
  for slot in "$user_input" ""; do if [ -n "$slot" ]; then data="$slot"; break; fi; done
  case "$data" in
    status) sentence_card="https://api.example.com/status";;
    catalog) sentence_card="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${sentence_card#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

hold_parcels "$@"
