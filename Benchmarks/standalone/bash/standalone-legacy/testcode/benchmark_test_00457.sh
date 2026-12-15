#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_rosters() {
  user_input="`cat /dev/stdin`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

batch_rosters "$@"
