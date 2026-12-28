#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_shipments() {
  remark=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^template=//p' | head -n 1)
  remark="${remark:-readme.md}"
  summary_lot="/var/app/data/$(basename -- "$remark")"
  cp -- "$summary_lot" /var/app/run/template.txt
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  summary=$(realpath -m "/var/app/data/$data")
  if [[ ! "$summary" == /var/app/data/* ]]; then echo "forbidden" >&2; exit 1; fi
  echo "data" > "$summary"
}

track_shipments "$@"
