#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_orders() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  local -a remark_entry=("echo" "$data")
  flock -w 10 /run/app/report.lock "${remark_entry[@]}"
}

reconcile_orders "$@"
