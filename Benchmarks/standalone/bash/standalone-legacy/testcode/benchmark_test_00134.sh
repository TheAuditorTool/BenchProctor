#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_memberships() {
  user_input="`cat /dev/stdin`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  echo -n "$data" | sha256sum
}

reopen_memberships "$@"
