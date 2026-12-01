#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00051() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data "%s" "${user_input}"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

benchmark_test_00051 "$@"
