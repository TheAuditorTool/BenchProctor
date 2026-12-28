#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_vouchers() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

reassign_vouchers "$@"
