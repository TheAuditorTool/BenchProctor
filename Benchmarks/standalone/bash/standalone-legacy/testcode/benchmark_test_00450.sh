#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_locations() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  checked_path=`realpath -m "/var/app/data/$data"`
  case "$checked_path" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  rm -f "$checked_path"
}

reassign_locations "$@"
