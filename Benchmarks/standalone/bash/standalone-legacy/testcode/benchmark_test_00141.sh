#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_donations() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  printf '%s' "$data" | shasum -a 1
}

assign_donations "$@"
