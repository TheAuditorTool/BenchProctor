#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_bookings() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  echo "data" > "/var/uploads/$data"
}

price_bookings "$@"
