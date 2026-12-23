#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_orders() {
  user_input="`cat /dev/stdin`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  echo -n "$data" | md5sum
}

create_orders "$@"
