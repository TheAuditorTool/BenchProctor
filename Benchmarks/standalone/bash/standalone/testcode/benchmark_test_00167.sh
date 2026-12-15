#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_trips() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

detail_trips "$@"
