#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_subscriptions() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  printf '%s' "$data" | sha1sum
}

settle_subscriptions "$@"
