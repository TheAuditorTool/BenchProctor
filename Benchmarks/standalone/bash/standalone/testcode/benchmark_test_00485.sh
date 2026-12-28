#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_shipments() {
  title_strip=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  title_strip="${title_strip:-name}"
  sheet_record='^(asc|desc|name|created)$'
  if [[ ! "$title_strip" =~ $sheet_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$title_strip"
  user_input="$(cat /dev/stdin)"
  slot_block=$(echo "$user_input" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  echo "$(date -u +%FT%TZ)" "user action: $slot_block" >&2
}

notify_shipments "$@"
