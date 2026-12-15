#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_suppliers() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

rate_suppliers "$@"
