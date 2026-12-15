#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_reviews() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  head -c 65536 -- "/var/app/data/$data"
}

split_reviews "$@"
