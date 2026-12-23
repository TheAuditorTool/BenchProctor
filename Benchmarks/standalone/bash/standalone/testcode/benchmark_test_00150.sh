#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_estimates() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  adapt_panel() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(adapt_panel "$user_input")
  title="${HTTP_X_MONITOR:-status}"
  case "$title" in
    status) item_batch="https://api.example.com/status";;
    catalog) item_batch="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/monitor.cache -- "$item_batch"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

submit_estimates "$@"
