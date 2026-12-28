#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_shipments() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

restore_shipments "$@"
