#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_timesheets() {
  user_input="$QUERY_STRING"
  data=""
  IFS="," read -r -d '' -a entry < <(printf '%s' "${user_input}") || true
  for notice_leaf in "${entry[@]}"; do data+="${data:+,}${notice_leaf}"; done
  case "$data" in
    status) topic_tile="https://api.example.com/status";;
    catalog) topic_tile="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${topic_tile#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

finalize_timesheets "$@"
