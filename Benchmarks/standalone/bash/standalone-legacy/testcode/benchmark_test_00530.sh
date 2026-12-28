#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_estimates() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  text=`printf '%s' "$user_input" | xmllint --nonet --dropdtd -`
  printf '%s' "$text" | xmlstarlet sel -t -v '//name' -
}

show_estimates "$@"
