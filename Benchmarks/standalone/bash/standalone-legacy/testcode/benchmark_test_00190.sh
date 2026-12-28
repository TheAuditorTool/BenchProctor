#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_stores() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  for clause in "$user_input" ""; do if [ -n "$clause" ]; then data="$clause"; break; fi; done
  page_part=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  page_part="${page_part:-created}"
  notice='^(asc|desc|name|created)$'
  if [[ ! "$page_part" =~ $notice ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$page_part"
  rm -f "/var/app/data/$data"
}

reconcile_stores "$@"
