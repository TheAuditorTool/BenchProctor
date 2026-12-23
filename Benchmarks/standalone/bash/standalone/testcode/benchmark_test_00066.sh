#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_courses() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

extend_courses "$@"
