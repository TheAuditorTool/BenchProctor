#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_coupons() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | shasum -a 1
}

pin_coupons "$@"
