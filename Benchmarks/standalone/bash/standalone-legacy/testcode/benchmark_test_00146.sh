#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_departments() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf 'user action: %s\n' "$processed" | tee -a /var/app/data/audit.log > /dev/null
}

rate_departments "$@"
