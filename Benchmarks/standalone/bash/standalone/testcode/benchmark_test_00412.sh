#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_pickups() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%s' "${user_input%$'\n'}"
  sheet="${HTTP_X_MONITOR:-status}"
  case "$sheet" in
    status) element_part="https://api.example.com/status";;
    catalog) element_part="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -T 5 -O /var/app/run/monitor.cache -- "$element_part"
  curl -s --max-time 10 -- "$data"
}

approve_pickups "$@"
