#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_rosters() {
  user_input="$HTTP_ORIGIN"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | gpg --batch --print-md MD5
}

reserve_rosters "$@"
