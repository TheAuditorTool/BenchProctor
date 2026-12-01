#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00198() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=$(printf "%s" "$user_input")
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  rm -f "$checked_path"
}

benchmark_test_00198 "$@"
