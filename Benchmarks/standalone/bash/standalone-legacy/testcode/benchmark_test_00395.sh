#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_rewards() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

finalize_rewards "$@"
