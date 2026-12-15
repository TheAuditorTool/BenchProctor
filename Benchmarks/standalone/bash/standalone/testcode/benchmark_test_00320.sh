#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_balances() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

merge_balances "$@"
