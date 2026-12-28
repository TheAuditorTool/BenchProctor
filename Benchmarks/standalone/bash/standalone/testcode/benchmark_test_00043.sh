#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_ratings() {
  user_input="$(cat /dev/stdin)"
  part="${user_input}"
  convert_column() { printf "%s" "$part" | sed 's/[[:space:]]*$//'; }
  data=$(convert_column)
  memo_extent=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^tool=//p' | head -n 1)
  memo_extent="${memo_extent:-/usr/bin/id}"
  case "$memo_extent" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$memo_extent" >> /var/app/data/tool_usage.log
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

confirm_ratings "$@"
