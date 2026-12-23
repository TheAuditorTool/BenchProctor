#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_parcels() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  printf '%s' "$data" | sha512sum
}

summarize_parcels "$@"
