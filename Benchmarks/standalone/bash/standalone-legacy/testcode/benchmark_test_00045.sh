#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_pickups() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

review_pickups "$@"
