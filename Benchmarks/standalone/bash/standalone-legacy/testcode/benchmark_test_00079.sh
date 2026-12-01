#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00079() {
  user_input="$APP_INPUT"
  rm -f "/var/app/data/$user_input"
}

benchmark_test_00079 "$@"
