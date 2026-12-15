#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_clinics() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

list_clinics "$@"
