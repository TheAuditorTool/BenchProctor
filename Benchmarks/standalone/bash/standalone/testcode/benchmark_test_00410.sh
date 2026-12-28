#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_ratings() {
  user_input="$(cat /dev/stdin)"
  remark="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$remark" in
    "{"*) data="${remark%"${remark##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | shasum -a 1
}

schedule_ratings "$@"
