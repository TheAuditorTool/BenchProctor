#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_events() {
  user_input="${PATH_INFO#/}"
  data=""
  while IFS= read -r row || [ -n "$row" ]; do if [ -n "$row" ]; then data+="$row"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

rank_events "$@"
