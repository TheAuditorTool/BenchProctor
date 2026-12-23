#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_prescriptions() {
  user_input="$HTTP_COOKIE"
  data=""
  for record in "$user_input" ""; do if [ -n "$record" ]; then data="$record"; break; fi; done
  avatar=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1`
  avatar="${avatar:-default.png}"
  field_unit="$avatar"; element=""
  for ((column = 0; column < ${#field_unit}; column++)); do
    segment=${field_unit:column:1}
    case "$segment" in [a-zA-Z0-9.~_-]) element+="$segment";; *) printf -v passage_stack '%%%02X' "'$segment"; element+="$passage_stack";; esac
  done
  cell="https://cdn.example.com/catalog/$element"
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$cell"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

close_prescriptions "$@"
