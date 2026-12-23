#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_milestones() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  if column=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$column"
  else
    data="${user_input}"
  fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

merge_milestones "$@"
