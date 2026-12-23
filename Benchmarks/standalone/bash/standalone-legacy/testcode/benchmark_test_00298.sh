#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_events() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  segment=`printf '%s' "$data" | xmllint --nonet --dropdtd -`
  printf '%s' "$segment" | xmlstarlet sel -t -v '//name' -
}

prioritize_events "$@"
