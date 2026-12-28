#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_accounts() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  note=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  note="${note:-created}"
  topic_row='^(asc|desc|name|created)$'
  if [[ ! "$note" =~ $topic_row ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$note"
  _schema_re='^[a-zA-Z0-9%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  eval echo "~$data"
}

submit_accounts "$@"
