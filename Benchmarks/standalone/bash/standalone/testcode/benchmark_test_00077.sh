#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00077() {
  user_input="$APP_INPUT"
  data="${user_input//$'\x00'/}"
  eval echo "~$data"
}

benchmark_test_00077 "$@"
