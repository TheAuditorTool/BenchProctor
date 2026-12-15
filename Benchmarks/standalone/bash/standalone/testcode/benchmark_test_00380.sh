#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_orders() {
  user_input="$PATH_INFO"
  printf -v data '%.8192s' "$user_input"
  processed=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

publish_orders "$@"
