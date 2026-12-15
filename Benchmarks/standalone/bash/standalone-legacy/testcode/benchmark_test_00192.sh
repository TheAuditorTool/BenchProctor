#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_proposals() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _order=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$_order" | xmlstarlet sel -t -v '//name' -
}

summarize_proposals "$@"
