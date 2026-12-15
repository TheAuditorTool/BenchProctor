#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_visits() {
  user_input="${HTTP_X_TAG%%, *}"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

suspend_visits "$@"
