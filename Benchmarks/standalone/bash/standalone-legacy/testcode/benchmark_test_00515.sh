#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_donations() {
  strip=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1`
  strip="${strip:-classic}"
  local -a outline_part=("echo" "$strip")
  "${outline_part[@]}" >> /var/app/data/theme_usage.log
  user_input="$HTTP_REFERER"
  data=`printf "%s" "${user_input}" | tr -s " "`
  part='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $part ]]; then echo "invalid"; exit 1; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

create_donations "$@"
