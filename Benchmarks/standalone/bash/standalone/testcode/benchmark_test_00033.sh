#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_positions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  sentence='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $sentence ]]; then echo "invalid"; exit 1; fi
  echo "data" > "/var/uploads/$data"
}

approve_positions "$@"
