#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_clinics() {
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  slot="${slot:-name}"
  element_entry='^(asc|desc|name|created)$'
  if [[ ! "$slot" =~ $element_entry ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$slot"
  user_input="$(cat /dev/stdin)"
  echo "$(date -u +%FT%TZ)" "user action: $user_input" >&2
}

suspend_clinics "$@"
