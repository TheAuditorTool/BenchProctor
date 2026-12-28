#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_vouchers() {
  user_input="$HTTP_REFERER"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

confirm_vouchers "$@"
