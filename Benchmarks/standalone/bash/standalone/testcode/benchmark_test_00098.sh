#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_timesheets() {
  phrase="${HTTP_X_TOOL:-/usr/bin/id}"
  case "$phrase" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$phrase" >> /var/app/data/tool_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

update_timesheets "$@"
