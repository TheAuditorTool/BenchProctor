#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_transfers() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

reopen_transfers "$@"
