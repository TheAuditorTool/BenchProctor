#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_batches() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | gpg --batch --print-md SHA3-256
}

pause_batches "$@"
