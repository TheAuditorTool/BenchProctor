#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_menus() {
  avatar=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^avatar=//p' | head -n 1`
  avatar="${avatar:-https://cdn.example.com/avatars/default.png}"
  column='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$avatar" =~ $column ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$avatar"
  user_input="$QUERY_STRING"
  data=`printf "%b" "${user_input//%/\\\x}"`
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

tally_menus "$@"
