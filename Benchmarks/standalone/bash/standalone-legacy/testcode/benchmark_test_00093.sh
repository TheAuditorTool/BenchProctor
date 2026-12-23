#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_allocations() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  note="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$note" in
    "{"*) data="${note%"${note##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

settle_allocations "$@"
