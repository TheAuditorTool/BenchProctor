#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_bookings() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

lock_bookings "$@"
