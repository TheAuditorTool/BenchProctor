#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_lots() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  printf -v data '%.8192s' "$user_input"
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

notify_lots "$@"
