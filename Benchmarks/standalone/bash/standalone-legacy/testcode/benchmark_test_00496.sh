#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_jobs() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

show_jobs "$@"
