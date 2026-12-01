#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00089() {
  user_input="$APP_INPUT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

benchmark_test_00089 "$@"
