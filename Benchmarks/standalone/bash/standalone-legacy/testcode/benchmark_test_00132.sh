#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_programs() {
  user_input="$HTTP_USER_AGENT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  cp -- "/var/app/data/$data" /var/app/outbox/
}

restore_programs "$@"
