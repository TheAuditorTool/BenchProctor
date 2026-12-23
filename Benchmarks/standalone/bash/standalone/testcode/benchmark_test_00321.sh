#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_ratings() {
  user_input="$(cat /dev/stdin)"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | cksum
}

reserve_ratings "$@"
