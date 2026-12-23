#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_lessons() {
  user_input="${PATH_INFO#/}"
  data="${user_input:-default}"
  segment='^(true|false|1|0)$'
  if [[ ! "$data" =~ $segment ]]; then echo "invalid bool" >&2; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

notify_lessons "$@"
