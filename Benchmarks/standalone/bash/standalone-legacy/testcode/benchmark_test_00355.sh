#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_bookings() {
  user_input="`cat /dev/stdin`"
  notice="${user_input}"
  combine_strip() { printf "%s" "$notice" | sed 's/[[:space:]]*$//'; }
  data=`combine_strip`
  printf '%s' "$data" | shasum -a 1
}

cancel_bookings "$@"
