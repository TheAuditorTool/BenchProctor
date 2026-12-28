#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_fleets() {
  user_input="`sed -n '/^\r*$/{n;s/\r$//;p;q}'`"
  data=""
  for item in "$user_input" ""; do if [ -n "$item" ]; then data="$item"; break; fi; done
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

list_fleets "$@"
