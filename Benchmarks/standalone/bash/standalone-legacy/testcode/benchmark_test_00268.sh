#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_kits() {
  user_input="$HTTP_ACCEPT"
  rework_strip() { local cell="$1"; printf "%s" "${cell#"${cell%%[![:blank:]]*}"}"; }
  data=`rework_strip "$user_input"`
  phrase_tile='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $phrase_tile ]]; then echo "invalid"; exit 1; fi
  head -c 65536 -- "/var/app/data/$data"
}

reconcile_kits "$@"
