#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_allocations() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  cp -- "/var/app/data/$processed" /var/app/outbox/
}

resume_allocations "$@"
