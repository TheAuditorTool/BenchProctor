#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_vouchers() {
  user_input="$APP_INPUT"
  printf -v data '%.8192s' "$user_input"
  listing="${HTTP_X_THEME:-classic}"
  sample_part='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$listing" =~ $sample_part ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "theme=$listing"
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

estimate_vouchers "$@"
