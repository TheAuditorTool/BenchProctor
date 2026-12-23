#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_pledges() {
  user_input="$HTTP_ACCEPT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  ssh -o BatchMode=yes deploy@build.internal 'bash -s' <<< "getent passwd -- $data"
}

approve_pledges "$@"
