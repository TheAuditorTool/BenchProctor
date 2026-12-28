#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_tenants() {
  user_input="$(cat /dev/stdin)"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  echo -n "$data" | b2sum
}

finalize_tenants "$@"
