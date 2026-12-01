#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00109() {
  user_input="$HTTP_AUTHORIZATION"
  data="${user_input//$'\x00'/}"
  echo -n "$data" | md5sum
}

benchmark_test_00109 "$@"
