#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_allocations() {
  user_input="$HTTP_X_FORWARDED_FOR"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  topic='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $topic ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

extend_allocations "$@"
