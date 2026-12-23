#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_products() {
  user_input="$(cat /dev/stdin)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  tile='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $tile ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

pin_products "$@"
