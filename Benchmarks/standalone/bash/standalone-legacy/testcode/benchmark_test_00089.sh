#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_appointments() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  printf -v data '%.8192s' "$user_input"
  case "$data" in /bin/echo|/bin/cat|/usr/bin/id) ;; *) echo "forbidden binary" >&2; exit 1;; esac
  awk -v bin="$data" 'BEGIN { system(bin) }'
}

review_appointments "$@"
