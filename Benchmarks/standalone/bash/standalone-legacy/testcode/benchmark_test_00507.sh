#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_listings() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

estimate_listings "$@"
