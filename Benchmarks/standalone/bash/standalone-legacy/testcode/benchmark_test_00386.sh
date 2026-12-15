#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_vouchers() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

create_vouchers "$@"
