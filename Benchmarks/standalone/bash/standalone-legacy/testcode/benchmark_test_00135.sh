#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_appointments() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  cell='^(.*)$'
  if [[ $user_input =~ $cell ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  avatar="${HTTP_X_AVATAR:-https://cdn.example.com/avatars/default.png}"
  summary_extent='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$avatar" =~ $summary_extent ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$avatar"
  case "$data" in
    status) segment="https://api.example.com/status";;
    catalog) segment="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${segment#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

schedule_appointments "$@"
