#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_vehicles() {
  user_input="$QUERY_STRING"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$processed"
}

rate_vehicles "$@"
