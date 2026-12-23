#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_bookings() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | gpg --batch --print-md SHA512
}

rate_bookings "$@"
