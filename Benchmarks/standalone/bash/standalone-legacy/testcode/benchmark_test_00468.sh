#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_receipts() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  detail="${data//..\//}"
  cp -- "/var/app/data/$detail" /var/app/outbox/
}

tally_receipts "$@"
