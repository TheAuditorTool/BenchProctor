#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_enrollments() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  case "$data" in
    status) memo="https://api.example.com/status";;
    catalog) memo="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${memo#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

pause_enrollments "$@"
