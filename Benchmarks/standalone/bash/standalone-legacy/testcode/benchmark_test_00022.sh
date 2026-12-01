#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00022() {
  user_input="$PATH_INFO"
  data=`printf "%b" "${user_input//%/\\\x}"`
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

benchmark_test_00022 "$@"
