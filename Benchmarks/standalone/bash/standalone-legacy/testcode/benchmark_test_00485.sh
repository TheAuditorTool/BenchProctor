#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_trips() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

show_trips "$@"
