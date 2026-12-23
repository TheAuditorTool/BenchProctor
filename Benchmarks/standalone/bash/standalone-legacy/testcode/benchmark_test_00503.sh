#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_registrations() {
  user_input="${HTTP_X_TAG%%, *}"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  field='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $field ]]; then echo "invalid"; exit 1; fi
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

transfer_registrations "$@"
