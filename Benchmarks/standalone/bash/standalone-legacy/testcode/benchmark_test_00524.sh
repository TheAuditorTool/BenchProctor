#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_enrollments() {
  user_input="$APP_INPUT"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  cat "/var/app/data/$data"
}

restore_enrollments "$@"
