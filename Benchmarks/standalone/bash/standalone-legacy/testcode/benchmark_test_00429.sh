#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_tours() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  printf '%s\n' "Action: $parsed_bool" >> /var/app/data/actions.log
}

track_tours "$@"
