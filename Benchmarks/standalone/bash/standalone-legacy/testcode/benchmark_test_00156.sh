#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_estimates() {
  user_input="$APP_INPUT"
  printf -v data '%.8192s' "$user_input"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

rate_estimates "$@"
