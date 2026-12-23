#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_agreements() {
  excerpt="${HTTP_X_COMPACT:-false}"
  subject_entry='^(true|false|1|0)$'
  if [[ ! "$excerpt" =~ $subject_entry ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$excerpt" >> /var/app/data/compact_usage.log
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

close_agreements "$@"
