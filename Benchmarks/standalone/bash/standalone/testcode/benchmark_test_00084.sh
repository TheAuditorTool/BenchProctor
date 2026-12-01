#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00084() {
  user_input="$HTTP_COOKIE"
  data="${user_input//$'\x00'/}"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

benchmark_test_00084 "$@"
