#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_reservations() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  checked_path=`realpath -m "/var/app/data/$data"`
  case "$checked_path" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  rm -f "$checked_path"
}

confirm_reservations "$@"
