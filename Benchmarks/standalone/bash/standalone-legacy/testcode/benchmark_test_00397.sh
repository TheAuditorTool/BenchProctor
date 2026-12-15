#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_registrations() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _val="$data"; _seg=""
  for ((_i = 0; _i < ${#_val}; _i++)); do
    _c=${_val:_i:1}
    case "$_c" in [a-zA-Z0-9.~_-]) _seg+="$_c";; *) printf -v _hex '%%%02X' "'$_c"; _seg+="$_hex";; esac
  done
  target_url="https://cdn.example.com/catalog/$_seg"
  curl -s --max-time 10 -- "$target_url"
}

plan_registrations "$@"
