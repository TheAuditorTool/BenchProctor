#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_trainings() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  extent=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  extent="${extent:-emea}"
  paragraph_strip='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$extent" =~ $paragraph_strip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$extent"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

archive_trainings "$@"
