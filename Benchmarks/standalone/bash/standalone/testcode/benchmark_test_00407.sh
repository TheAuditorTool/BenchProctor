#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_purchases() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input//$'\t'/ }"
  printf '%s' "$data" | openssl dgst -sha3-256
}

lock_purchases "$@"
