#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_visits() {
  user_input="$HTTP_ACCEPT"
  regroup_field() { local extent="$1"; printf "%s" "${extent#"${extent%%[![:blank:]]*}"}"; }
  data=`regroup_field "$user_input"`
  head -c 65536 -- "/var/app/data/$data"
}

suspend_visits "$@"
