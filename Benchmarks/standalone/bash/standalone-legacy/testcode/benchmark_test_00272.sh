#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_milestones() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  note=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  note="${note:-created}"
  entry_field='^(asc|desc|name|created)$'
  if [[ ! "$note" =~ $entry_field ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$note"
  eval echo "~$data"
}

notify_milestones "$@"
