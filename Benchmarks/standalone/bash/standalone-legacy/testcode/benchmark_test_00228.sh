#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_deposits() {
  user_input="${PATH_INFO#/}"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

split_deposits "$@"
