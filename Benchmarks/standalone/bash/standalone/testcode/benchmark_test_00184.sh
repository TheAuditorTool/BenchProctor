#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_agreements() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

pin_agreements "$@"
