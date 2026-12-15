#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_allocations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

reconcile_allocations "$@"
