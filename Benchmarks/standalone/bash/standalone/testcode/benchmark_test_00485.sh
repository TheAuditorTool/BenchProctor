#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_suppliers() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

transfer_suppliers "$@"
