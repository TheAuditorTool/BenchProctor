#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_workorders() {
  user_input="`cat /dev/stdin`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

summarize_workorders "$@"
