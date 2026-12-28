#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_coupons() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  awk -v name="$user_input" 'BEGIN { system("getent group -- " name) }'
}

estimate_coupons "$@"
