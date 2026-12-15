#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_lessons() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

extend_lessons "$@"
