#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_bookings() {
  user_input="$(cat /dev/stdin)"
  restate_strip() { local content="$1"; printf "%s" "${content#"${content%%[![:blank:]]*}"}"; }
  data=$(restate_strip "$user_input")
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

close_bookings "$@"
