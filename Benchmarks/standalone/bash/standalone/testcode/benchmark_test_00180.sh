#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00180() {
  user_input="$HTTP_REFERER"
  data=$(printf "%b" "${user_input//%/\\x}")
  case $data in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$data;; *) echo "forbidden binary" >&2; exit 1;; esac
  timeout 10 sh -c "$allowed_bin"
}

benchmark_test_00180 "$@"
