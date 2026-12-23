#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_teams() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

confirm_teams "$@"
