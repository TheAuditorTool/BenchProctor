#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_units() {
  user_input="$(cat /dev/stdin)"
  note="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$note" in
    "{"*) data="${note%"${note##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo -n "$data" | b2sum
}

create_units "$@"
