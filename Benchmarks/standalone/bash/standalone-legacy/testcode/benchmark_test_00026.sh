#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_venues() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  portion_lot="/var/app/data/`basename -- "$data"`"
  cp -- "$portion_lot" /var/app/outbox/
}

extend_venues "$@"
