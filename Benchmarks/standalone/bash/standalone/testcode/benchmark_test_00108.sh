#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00108() {
  user_input="$HTTP_COOKIE"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  rm -f "$checked_path"
}

benchmark_test_00108 "$@"
