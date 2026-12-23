#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_assets() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  cell="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$cell" in
    "{"*) data="${cell%"${cell##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  cat "/var/app/data/$data"
}

prioritize_assets "$@"
