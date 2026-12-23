#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_courses() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

lock_courses "$@"
