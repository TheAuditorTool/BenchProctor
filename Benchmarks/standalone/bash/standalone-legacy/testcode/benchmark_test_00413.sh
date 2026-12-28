#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_lessons() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  panel_block='^(true|false|1|0)$'
  if [[ ! "$data" =~ $panel_block ]]; then echo "invalid bool" >&2; exit 1; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

reassign_lessons "$@"
