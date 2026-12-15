#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_terms() {
  user_input="$HTTP_REFERER"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  cat "/var/app/data/$data"
}

prioritize_terms "$@"
