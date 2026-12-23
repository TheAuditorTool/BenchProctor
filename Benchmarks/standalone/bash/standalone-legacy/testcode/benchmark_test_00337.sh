#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_courses() {
  user_input="$HTTP_ORIGIN"
  printf -v data '%s' "${user_input%$'\n'}"
  column="${HTTP_X_SHEET:-spring}"
  draft_stack="$column"; segment=""
  for ((record = 0; record < ${#draft_stack}; record++)); do
    piece=${draft_stack:record:1}
    case "$piece" in [a-zA-Z0-9.~_-]) segment+="$piece";; *) printf -v panel_lot '%%%02X' "'$piece"; segment+="$panel_lot";; esac
  done
  element="https://cdn.example.com/catalog/$segment"
  wget -q -T 5 -O /var/app/run/sheet.cache -- "$element"
  curl -s --max-time 10 -- "$data"
}

plan_courses "$@"
