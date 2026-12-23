#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_rewards() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  paragraph='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

archive_rewards "$@"
