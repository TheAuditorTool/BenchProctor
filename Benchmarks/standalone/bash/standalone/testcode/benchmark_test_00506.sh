#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_lots() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

prioritize_lots "$@"
