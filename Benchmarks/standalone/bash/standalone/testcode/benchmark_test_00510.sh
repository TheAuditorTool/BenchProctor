#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_reservations() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | sha1sum
}

cancel_reservations "$@"
