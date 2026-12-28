#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_products() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

reassign_products "$@"
