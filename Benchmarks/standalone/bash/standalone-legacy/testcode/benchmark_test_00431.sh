#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_discounts() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

prioritize_discounts "$@"
