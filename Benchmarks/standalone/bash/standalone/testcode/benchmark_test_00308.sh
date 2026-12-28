#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_milestones() {
  remark=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^template=//p' | head -n 1)
  remark="${remark:-readme.md}"
  excerpt_page="/var/app/data/$(basename -- "$remark")"
  cp -- "$excerpt_page" /var/app/run/template.txt
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  echo "data" > "/var/uploads/$data"
}

track_milestones "$@"
