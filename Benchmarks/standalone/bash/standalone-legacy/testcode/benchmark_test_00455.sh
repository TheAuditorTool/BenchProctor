#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_rewards() {
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

settle_rewards "$@"
