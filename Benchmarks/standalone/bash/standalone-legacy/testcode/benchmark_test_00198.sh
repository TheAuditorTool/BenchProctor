#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00198() {
  user_input="$PATH_INFO"
  case $user_input in config.json|index.html|readme.md) checked_path="/var/app/data/$user_input";; *) echo "forbidden"; exit 1;; esac
  rm -f "$checked_path"
}

benchmark_test_00198 "$@"
