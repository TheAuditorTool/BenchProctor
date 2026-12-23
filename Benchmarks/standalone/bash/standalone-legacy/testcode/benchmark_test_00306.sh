#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_contacts() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  local -a part=("echo" "$data")
  flock -w 10 /run/app/report.lock "${part[@]}"
}

estimate_contacts "$@"
