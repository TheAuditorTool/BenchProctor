#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_lessons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  clause="${user_input}"
  present_item() { printf "%s" "$clause" | sed 's/[[:space:]]*$//'; }
  data=`present_item`
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

estimate_lessons "$@"
