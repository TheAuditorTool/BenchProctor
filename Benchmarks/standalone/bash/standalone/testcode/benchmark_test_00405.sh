#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_channels() {
  user_input="$(cat /dev/stdin)"
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$processed"
}

confirm_channels "$@"
