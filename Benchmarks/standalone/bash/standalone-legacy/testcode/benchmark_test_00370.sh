#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_appointments() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  card="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$card" in
    "{"*) data="${card%"${card##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

create_appointments "$@"
