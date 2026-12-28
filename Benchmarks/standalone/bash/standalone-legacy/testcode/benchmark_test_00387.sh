#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_bookings() {
  user_input="$QUERY_STRING"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  echo -n "$data" | b2sum
}

hold_bookings "$@"
