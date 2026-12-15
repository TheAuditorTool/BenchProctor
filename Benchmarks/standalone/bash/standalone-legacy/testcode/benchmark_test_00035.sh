#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_locations() {
  user_input="$PATH_INFO"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

confirm_locations "$@"
