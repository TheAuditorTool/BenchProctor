#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_balances() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

activate_balances "$@"
