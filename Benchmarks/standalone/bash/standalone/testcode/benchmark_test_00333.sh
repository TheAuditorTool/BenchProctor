#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_deliveries() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | shasum -a 1
}

split_deliveries "$@"
