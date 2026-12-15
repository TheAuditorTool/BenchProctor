#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_patients() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  curl -s --max-time 10 -- "$data"
}

track_patients "$@"
