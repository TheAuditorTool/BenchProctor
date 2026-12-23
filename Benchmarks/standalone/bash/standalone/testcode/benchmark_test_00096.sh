#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_loans() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

extend_loans "$@"
