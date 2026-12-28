#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_bookings() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  summary="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$summary" in
    "{"*) data="${summary%"${summary##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "data" > "/var/uploads/$data"
}

hold_bookings "$@"
