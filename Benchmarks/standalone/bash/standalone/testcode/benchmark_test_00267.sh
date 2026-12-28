#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_rentals() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=$(printf "%b" "${user_input//%/\\x}")
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

cancel_rentals "$@"
