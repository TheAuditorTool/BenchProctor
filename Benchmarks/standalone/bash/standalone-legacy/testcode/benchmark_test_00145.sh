#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_menus() {
  user_input="`cat /dev/stdin`"
  note=`realpath -m "/var/app/data/$user_input"`
  case "$note" in /var/app/data/*) ;; *) echo "forbidden" >&2; exit 1;; esac
  head -c 65536 -- "$note"
}

submit_menus "$@"
