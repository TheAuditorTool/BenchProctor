#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_segments() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

duplicate_segments "$@"
