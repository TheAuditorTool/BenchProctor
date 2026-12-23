#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_memberships() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  convert_column() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(convert_column "$user_input")
  title="${HTTP_X_MONITOR:-status}"
  case "$title" in
    status) card_item="https://api.example.com/status";;
    catalog) card_item="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/monitor.cache -- "$card_item"
  case "$data" in
    status) card="https://api.example.com/status";;
    catalog) card="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  wget -q -O - -T 10 --max-redirect=0 -- "$card"
}

restore_memberships "$@"
