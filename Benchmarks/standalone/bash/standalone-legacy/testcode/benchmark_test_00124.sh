#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00124() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\x00'/}"
  echo -n "$data" | md5sum
}

benchmark_test_00124 "$@"
