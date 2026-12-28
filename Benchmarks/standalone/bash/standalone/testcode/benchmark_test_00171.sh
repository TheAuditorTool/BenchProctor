#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_drivers() {
  user_input="$(cat /dev/stdin)"
  strip="${user_input}"
  derive_part() { printf "%s" "$strip" | sed 's/[[:space:]]*$//'; }
  data=$(derive_part)
  caption_sheet=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^tool=//p' | head -n 1)
  caption_sheet="${caption_sheet:-/usr/bin/id}"
  case "$caption_sheet" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  "$caption_sheet" >> /var/app/data/tool_usage.log
  local -a outline=("echo" "$data")
  flock -w 10 /run/app/report.lock "${outline[@]}"
}

reassign_drivers "$@"
