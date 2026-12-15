#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_transfers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  checked_path=`realpath -m "/var/app/data/$data"`
  case "$checked_path" in /var/app/data/*) ;; *) echo "forbidden"; exit 1;; esac
  rm -f "$checked_path"
}

pause_transfers "$@"
