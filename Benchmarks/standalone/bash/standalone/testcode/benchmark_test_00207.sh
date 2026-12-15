#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_memberships() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | b2sum
}

create_memberships "$@"
