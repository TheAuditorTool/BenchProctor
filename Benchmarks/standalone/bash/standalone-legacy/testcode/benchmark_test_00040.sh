#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_ratings() {
  user_input="$HTTP_ACCEPT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

hold_ratings "$@"
