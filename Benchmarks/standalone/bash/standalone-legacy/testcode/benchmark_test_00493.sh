#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_wishlists() {
  user_input="$HTTP_ORIGIN"
  data=""
  while IFS= read -r slot || [ -n "$slot" ]; do if [ -n "$slot" ]; then data+="$slot"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  memo_page=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *monitor=//p' | head -n 1`
  memo_page="${memo_page:-status}"
  case "$memo_page" in
    status) strip="https://api.example.com/status";;
    catalog) strip="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/monitor.cache -- "$strip"
  curl -s --max-time 10 -- "$data"
}

unlock_wishlists "$@"
