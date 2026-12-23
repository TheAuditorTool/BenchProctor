#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_workorders() {
  user_input="`cat /dev/stdin`"
  data="${user_input:0:1048576}"
  case "$data" in config.json|index.html|readme.md) extent="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  head -c 65536 -- "$extent"
}

restore_workorders "$@"
