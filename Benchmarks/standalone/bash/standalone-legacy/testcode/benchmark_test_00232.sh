#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_portfolios() {
  sheet=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  sheet="${sheet:-created}"
  notice_record='^(asc|desc|name|created)$'
  if [[ ! "$sheet" =~ $notice_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$sheet"
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

list_portfolios "$@"
