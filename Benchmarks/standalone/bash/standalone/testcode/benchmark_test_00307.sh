#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_claims() {
  user_input="$APP_INPUT"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$user_input"
}

split_claims "$@"
