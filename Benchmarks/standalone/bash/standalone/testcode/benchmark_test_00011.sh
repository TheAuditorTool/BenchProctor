#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_suppliers() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

rank_suppliers "$@"
