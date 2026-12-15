#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_drivers() {
  user_input="$HTTP_ACCEPT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

close_drivers "$@"
