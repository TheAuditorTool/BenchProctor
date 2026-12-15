#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_vouchers() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

plan_vouchers "$@"
