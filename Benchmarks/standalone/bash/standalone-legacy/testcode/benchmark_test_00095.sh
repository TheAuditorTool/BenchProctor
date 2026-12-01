#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00095() {
  user_input="$HTTP_X_FORWARDED_FOR"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

benchmark_test_00095 "$@"
