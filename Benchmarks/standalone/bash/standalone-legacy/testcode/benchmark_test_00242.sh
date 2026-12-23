#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_accounts() {
  user_input="${PATH_INFO#/}"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  posting='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $posting ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

assign_accounts "$@"
