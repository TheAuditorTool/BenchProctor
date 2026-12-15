#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_prices() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reserve_prices "$@"
