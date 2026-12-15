#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_plans() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  printf '%s' "$data" | b2sum
}

prioritize_plans "$@"
