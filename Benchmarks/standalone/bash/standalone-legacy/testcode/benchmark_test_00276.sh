#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_subscriptions() {
  user_input="`cat /dev/stdin`"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | b2sum
}

list_subscriptions "$@"
