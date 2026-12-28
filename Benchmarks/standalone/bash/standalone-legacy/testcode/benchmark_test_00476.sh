#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_memberships() {
  user_input="$HTTP_USER_AGENT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  detail=`realpath -m "/var/app/data/$data"`
  case "$detail" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  cp -- "$detail" /var/app/outbox/
}

price_memberships "$@"
