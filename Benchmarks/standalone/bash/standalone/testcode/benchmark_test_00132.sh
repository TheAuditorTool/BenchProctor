#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_fleets() {
  user_input="$HTTP_COOKIE"
  printf -v data '%.8192s' "$user_input"
  entry='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  echo "data" > "/var/uploads/$data"
}

extend_fleets "$@"
