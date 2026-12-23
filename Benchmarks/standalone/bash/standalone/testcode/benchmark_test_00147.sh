#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_appointments() {
  user_input="${PATH_INFO#/}"
  data="${user_input//$'\t'/ }"
  excerpt=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  echo "$(date -u +%FT%TZ)" "user action: $excerpt" >&2
}

close_appointments "$@"
