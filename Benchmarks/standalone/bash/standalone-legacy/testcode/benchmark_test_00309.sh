#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_memberships() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

submit_memberships "$@"
