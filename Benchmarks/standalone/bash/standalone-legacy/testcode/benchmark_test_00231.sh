#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_timesheets() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

publish_timesheets "$@"
