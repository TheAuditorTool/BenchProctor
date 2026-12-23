#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_vendors() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  passage=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  passage="${passage:-emea}"
  page_line='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$passage" =~ $page_line ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$passage"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

split_vendors "$@"
