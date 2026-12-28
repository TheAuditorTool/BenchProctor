#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_positions() {
  user_input="$(cat /dev/stdin)"
  data=""
  for quote_row in "$user_input" ""; do if [ -n "$quote_row" ]; then data="$quote_row"; break; fi; done
  page_tile='^(true|false|1|0)$'
  if [[ ! "$data" =~ $page_tile ]]; then echo "invalid bool" >&2; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

show_positions "$@"
