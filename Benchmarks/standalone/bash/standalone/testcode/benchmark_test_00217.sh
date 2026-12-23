#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_transfers() {
  user_input="$(cat /dev/stdin)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

reserve_transfers "$@"
