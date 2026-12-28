#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_periods() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%b" "${user_input//%/\\\x}"`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

rank_periods "$@"
