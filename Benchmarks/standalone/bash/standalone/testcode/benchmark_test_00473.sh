#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_warehouses() {
  user_input="$HTTP_X_FORWARDED_FOR"
  segment='^(.*)$'
  if [[ $user_input =~ $segment ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s' "$data" | openssl dgst -sha3-256
}

close_warehouses "$@"
