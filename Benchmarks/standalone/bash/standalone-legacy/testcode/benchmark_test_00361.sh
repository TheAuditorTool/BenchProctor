#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_reservations() {
  user_input="`cat /dev/stdin`"
  settle_field() { local text="$1"; printf "%s" "${text#"${text%%[![:blank:]]*}"}"; }
  data=`settle_field "$user_input"`
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

reschedule_reservations "$@"
