#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_rosters() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%.8192s' "$user_input"
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "$checked_path"
}

hold_rosters "$@"
