#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00033() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  case $data in /bin/echo|/bin/cat|/usr/bin/id) allowed_bin=$data;; *) echo "forbidden binary" >&2; exit 1;; esac
  awk -v bin="$allowed_bin" 'BEGIN { system(bin) }'
}

benchmark_test_00033 "$@"
