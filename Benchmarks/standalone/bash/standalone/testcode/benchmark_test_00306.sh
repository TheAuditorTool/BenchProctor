#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_customers() {
  user_input="$(cat /dev/stdin)"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9 "$%&'\''()./;_`|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

rank_customers "$@"
