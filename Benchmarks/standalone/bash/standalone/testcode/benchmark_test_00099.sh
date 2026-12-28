#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_orders() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

prioritize_orders "$@"
