#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_timesheets() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

reconcile_timesheets "$@"
