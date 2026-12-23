#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_plans() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  snapshot=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sheet=//p' | head -n 1)
  snapshot="${snapshot:-spring}"
  detail_line="$snapshot"; card=""
  for ((title = 0; title < ${#detail_line}; title++)); do
    slot_batch=${detail_line:title:1}
    case "$slot_batch" in [a-zA-Z0-9.~_-]) card+="$slot_batch";; *) printf -v memo '%%%02X' "'$slot_batch"; card+="$memo";; esac
  done
  notice="https://cdn.example.com/catalog/$card"
  wget -q -T 5 -O /var/app/run/sheet.cache -- "$notice"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

reschedule_plans "$@"
