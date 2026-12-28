#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_projects() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

reconcile_projects "$@"
