#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_milestones() {
  user_input="$QUERY_STRING"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  echo -n "$data" | md5sum
}

confirm_milestones "$@"
