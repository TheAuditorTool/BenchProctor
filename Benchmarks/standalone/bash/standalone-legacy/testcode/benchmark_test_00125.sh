#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_rewards() {
  segment_stack="${HTTP_X_LISTING:-catalog}"
  case "$segment_stack" in
    status) heading_line="https://api.example.com/status";;
    catalog) heading_line="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/listing.cache -- "$heading_line"
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  case "$data" in
    status) subject_leaf="https://api.example.com/status";;
    catalog) subject_leaf="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${subject_leaf#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

pin_rewards "$@"
