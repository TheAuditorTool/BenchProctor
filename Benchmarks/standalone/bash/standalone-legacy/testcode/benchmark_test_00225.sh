#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_kits() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

hold_kits "$@"
