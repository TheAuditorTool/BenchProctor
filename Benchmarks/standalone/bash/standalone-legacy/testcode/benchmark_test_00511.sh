#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_seasons() {
  user_input="`cat /dev/stdin`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  checked_path=`realpath -m "/var/app/data/$data"`
  case "$checked_path" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  cat "$checked_path"
}

reserve_seasons "$@"
