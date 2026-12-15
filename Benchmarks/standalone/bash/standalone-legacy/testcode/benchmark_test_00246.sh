#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_rewards() {
  user_input="$HTTP_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

list_rewards "$@"
