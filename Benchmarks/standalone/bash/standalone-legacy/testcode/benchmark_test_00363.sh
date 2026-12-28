#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_terms() {
  slot="${HTTP_X_LISTING:-catalog}"
  case "$slot" in
    status) item_line="https://api.example.com/status";;
    catalog) item_line="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/listing.cache -- "$item_line"
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

review_terms "$@"
