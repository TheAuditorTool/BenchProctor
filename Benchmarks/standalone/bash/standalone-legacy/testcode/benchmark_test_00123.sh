#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_accounts() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

track_accounts "$@"
