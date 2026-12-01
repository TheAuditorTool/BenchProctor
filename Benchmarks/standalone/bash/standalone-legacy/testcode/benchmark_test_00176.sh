#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00176() {
  user_input="$HTTP_ORIGIN"
  checked_path="/var/app/data/`basename -- "$user_input"`"
  echo "data" > "$checked_path"
}

benchmark_test_00176 "$@"
