#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_customers() {
  chunk=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1`
  chunk="${chunk:-classic}"
  local -a content_sheet=("echo" "$chunk")
  "${content_sheet[@]}" >> /var/app/data/theme_usage.log
  user_input="$HTTP_REFERER"
  data=`printf "%s" "${user_input}" | tr -s " "`
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

update_customers "$@"
