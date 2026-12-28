#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_orders() {
  user_input="$HTTP_ACCEPT"
  printf -v data '%s' "${user_input%$'\n'}"
  echo -n "$data" | sha256sum
}

approve_orders "$@"
