#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_teams() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for field_slip in "$user_input" ""; do if [ -n "$field_slip" ]; then data="$field_slip"; break; fi; done
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

close_teams "$@"
