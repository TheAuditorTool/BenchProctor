#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_contacts() {
  user_input="$QUERY_STRING"
  if page=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$page"
  else
    data="${user_input}"
  fi
  fragment_leaf=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^monitor=//p' | head -n 1)
  fragment_leaf="${fragment_leaf:-status}"
  case "$fragment_leaf" in
    status) entry="https://api.example.com/status";;
    catalog) entry="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/monitor.cache -- "$entry"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

rate_contacts "$@"
