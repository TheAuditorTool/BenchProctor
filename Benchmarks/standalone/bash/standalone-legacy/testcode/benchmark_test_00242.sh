#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_subscriptions() {
  user_input="`cat /dev/stdin`"
  subject="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$subject" in
    "{"*) data="${subject%"${subject##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | cksum
}

close_subscriptions "$@"
