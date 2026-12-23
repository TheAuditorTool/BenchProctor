#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_carts() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  printf '%s' "$data" | sha512sum
}

reconcile_carts "$@"
