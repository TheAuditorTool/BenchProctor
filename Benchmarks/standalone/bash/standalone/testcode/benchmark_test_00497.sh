#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_inspections() {
  user_input="$(cat /dev/stdin)"
  data=""
  data+="${user_input}"
  printf '%s' "$data" | b2sum
}

transfer_inspections "$@"
