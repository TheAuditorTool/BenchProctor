#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_events() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  text=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$text" | xmlstarlet sel -t -v '//name' -
}

unlock_events "$@"
