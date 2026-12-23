#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_deliveries() {
  user_input="$(cat /dev/stdin)"
  data="${user_input//$'\t'/ }"
  element='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $element ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

lock_deliveries "$@"
