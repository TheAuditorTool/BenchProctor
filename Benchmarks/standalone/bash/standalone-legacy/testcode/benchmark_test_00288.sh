#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_stores() {
  user_input="`cat /dev/stdin`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  processed=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

unlock_stores "$@"
