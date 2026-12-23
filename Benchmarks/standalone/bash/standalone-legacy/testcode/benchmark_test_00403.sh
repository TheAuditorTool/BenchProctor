#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_locations() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  echo "$user_input" | xmllint --noent --nonet - > /dev/null 2>&1
}

merge_locations "$@"
