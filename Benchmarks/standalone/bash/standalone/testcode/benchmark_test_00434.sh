#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_contacts() {
  user_input="$HTTP_ORIGIN"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  printf '%s\n' "$processed" "active" | paste -sd, - >> /var/data/output.csv
}

activate_contacts "$@"
