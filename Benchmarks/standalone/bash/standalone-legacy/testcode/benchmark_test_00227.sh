#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_loans() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  gather_block() { local strip="$1"; printf "%s" "${strip#"${strip%%[![:blank:]]*}"}"; }
  data=`gather_block "$user_input"`
  topic_line="$data"; quote=""
  for ((piece = 0; piece < ${#topic_line}; piece++)); do
    strip_entry=${topic_line:piece:1}
    case "$strip_entry" in [a-zA-Z0-9.~_-]) quote+="$strip_entry";; *) printf -v remark_card '%%%02X' "'$strip_entry"; quote+="$remark_card";; esac
  done
  posting_panel="https://cdn.example.com/catalog/$quote"
  wget -q -O - -T 10 --max-redirect=0 -- "$posting_panel"
}

prioritize_loans "$@"
