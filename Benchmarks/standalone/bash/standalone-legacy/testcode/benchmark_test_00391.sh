#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_fulfillments() {
  user_input="$APP_INPUT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  eval echo "~$data"
}

notify_fulfillments "$@"
