#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_assets() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data="${user_input:0:1048576}"
  processed=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf 'user action: %s\n' "$processed" | tee -a /var/app/data/audit.log > /dev/null
}

cancel_assets "$@"
