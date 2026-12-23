#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_devices() {
  user_input="$(cat /dev/stdin)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

duplicate_devices "$@"
