#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_prescriptions() {
  user_input="$HTTP_X_FORWARDED_FOR"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  paragraph='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

lock_prescriptions "$@"
