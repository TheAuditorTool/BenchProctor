#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_orders() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "$checked_path"
}

reassign_orders "$@"
