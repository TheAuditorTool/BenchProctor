#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_badges() {
  user_input="$QUERY_STRING"
  note="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$note" in
    "{"*) data="${note%"${note##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

show_badges "$@"
