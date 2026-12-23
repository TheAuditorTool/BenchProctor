#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_donations() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  notice=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sheet=//p' | head -n 1)
  notice="${notice:-spring}"
  draft_extent="$notice"; memo=""
  for ((title = 0; title < ${#draft_extent}; title++)); do
    item_tile=${draft_extent:title:1}
    case "$item_tile" in [a-zA-Z0-9.~_-]) memo+="$item_tile";; *) printf -v note '%%%02X' "'$item_tile"; memo+="$note";; esac
  done
  card="https://cdn.example.com/catalog/$memo"
  wget -q -T 5 -O /var/app/run/sheet.cache -- "$card"
  case "$data" in
    status) snapshot="https://api.example.com/status";;
    catalog) snapshot="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${snapshot#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

list_donations "$@"
