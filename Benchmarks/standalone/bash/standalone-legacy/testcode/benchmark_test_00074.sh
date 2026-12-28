#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_projects() {
  tile="${HTTP_X_REGION:-emea}"
  portion_part='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$tile" =~ $portion_part ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$tile"
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data="${user_input:-default}"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

notify_projects "$@"
