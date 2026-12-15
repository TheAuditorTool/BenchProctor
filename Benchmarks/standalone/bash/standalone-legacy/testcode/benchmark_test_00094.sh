#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_memberships() {
  user_input="$APP_INPUT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  case $data in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$data;; *) echo "forbidden binary" >&2; exit 1;; esac
  timeout 10 sh -c "$allowed_bin"
}

reassign_memberships "$@"
