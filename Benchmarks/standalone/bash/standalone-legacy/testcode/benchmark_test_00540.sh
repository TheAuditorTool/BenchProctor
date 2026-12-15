#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_timesheets() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reserve_timesheets "$@"
