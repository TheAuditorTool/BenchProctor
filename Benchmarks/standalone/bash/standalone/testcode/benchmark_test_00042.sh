#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_promotions() {
  user_input="$QUERY_STRING"
  if paragraph=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$paragraph"
  else
    data="${user_input}"
  fi
  panel_part=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^monitor=//p' | head -n 1)
  panel_part="${panel_part:-status}"
  case "$panel_part" in
    status) outline_stack="https://api.example.com/status";;
    catalog) outline_stack="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/monitor.cache -- "$outline_stack"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

approve_promotions "$@"
