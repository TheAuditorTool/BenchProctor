#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_rosters() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

duplicate_rosters "$@"
