#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00028() {
  user_input="$QUERY_STRING"
  case $user_input in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$user_input;; *) echo "forbidden binary" >&2; exit 1;; esac
  eval "$allowed_bin"
}

benchmark_test_00028 "$@"
