#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00130() {
  user_input="$(cat /dev/stdin)"
  printf -v data "%s" "${user_input}"
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  echo "data" > "$checked_path"
}

benchmark_test_00130 "$@"
