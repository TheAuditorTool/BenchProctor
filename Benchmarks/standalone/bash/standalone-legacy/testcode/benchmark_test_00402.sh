#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_badges() {
  note=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1`
  note="${note:-emea}"
  sheet_piece='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$note" =~ $sheet_piece ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$note"
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%.8192s' "$user_input"
  text=`realpath -m "/var/app/data/$data"`
  case "$text" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  echo "data" > "$text"
}

reserve_badges "$@"
