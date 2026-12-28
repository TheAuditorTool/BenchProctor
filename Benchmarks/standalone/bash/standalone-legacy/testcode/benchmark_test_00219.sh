#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_payments() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

finalize_payments "$@"
