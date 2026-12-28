#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_assets() {
  user_input="$HTTP_HOST"
  part="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$part" in
    "{"*) data="${part%"${part##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | shasum -a 512
}

schedule_assets "$@"
