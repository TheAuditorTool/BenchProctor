#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_payouts() {
  user_input="${PATH_INFO#/}"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | b2sum
}

rate_payouts "$@"
