#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00212() {
  user_input="$PATH_INFO"
  data="${user_input//$'\x00'/}"
  case $data in config.json|index.html|readme.md) checked_path="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  cat "$checked_path"
}

benchmark_test_00212 "$@"
