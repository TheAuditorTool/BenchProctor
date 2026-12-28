#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_orders() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  posting='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $posting ]]; then echo "invalid"; exit 1; fi
  timeout 10 sh -c "getent passwd -- $data"
}

review_orders "$@"
